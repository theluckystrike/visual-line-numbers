import { Notice, Plugin, TFile } from 'obsidian';
import type { Extension } from '@codemirror/state';
import type { EditorView } from '@codemirror/view';
import type { SponsorsManager } from './license/index';
import { createGitHubSponsors } from './license/github-obsidian';
import { fileOf, gutterExtension, refreshAll } from './editor';
import { MODES, formatStatusAriaLabel, formatStatusLabel, nextNumberMode, type NumberMode } from './numbering';
import { SPONSORS, bindPro, isPro, onProChange, resetPro } from './pro';
import { DEFAULT_SETTINGS, VisualLineNumbersSettingTab, effectiveSettings, normalizeSettings, type VisualLineNumbersSettings } from './settings';
import { setupHello } from './hello/index';
import WHATS_NEW from './whats-new.json';

/** How often to ask the license state whether a check is due. It sends a request only when signed in and due (7 days). */
const PRO_TICK_MS = 6 * 60 * 60 * 1000;
/** The note property that Pro reads: visual-line-numbers: false hides the gutter in that note. */
export const NOTE_PROPERTY = 'visual-line-numbers';
const COLOR_VARS: [keyof VisualLineNumbersSettings, string][] = [
	['colorAbsolute', '--vln-color-absolute'],
	['colorRelative', '--vln-color-relative'],
	['colorHybrid', '--vln-color-hybrid'],
];

export default class VisualLineNumbersPlugin extends Plugin {
	settings: VisualLineNumbersSettings = { ...DEFAULT_SETTINGS };
	/** GitHub Sponsors Pro state. Created in onload; null before that. */
	pro: SponsorsManager | null = null;
	private settingTab: VisualLineNumbersSettingTab | null = null;
	private statusBarEl: HTMLElement | null = null;
	/** The array that Obsidian reads. Changing it and calling workspace.updateOptions applies the change. */
	private readonly extensions: Extension[] = [];
	private installed = false;
	private unloaded = false;

	async onload(): Promise<void> {
		this.unloaded = false;
		// First: "What's new" reads its state before the settings load (packages/hello). It does not wait.
		setupHello(this, WHATS_NEW);
		await this.loadSettings();
		// No request here: a request needs a GitHub sign in first (Settings, Pro, Sign in with GitHub).
		const pro = createGitHubSponsors(this.app, this.manifest.id, SPONSORS, this);
		pro.init();
		this.pro = pro;
		bindPro(pro);
		this.register(onProChange(() => this.applySettings()));
		this.register(pro.onChange(() => this.settingTab?.update()));
		this.settingTab = new VisualLineNumbersSettingTab(this.app, this);
		this.addSettingTab(this.settingTab);
		this.registerEditorExtension(this.extensions);
		this.registerEvent(this.app.metadataCache.on('changed', () => refreshAll()));
		this.registerEvent(this.app.workspace.on('window-open', (win) => {
			if (!this.unloaded && win?.doc) this.applyColors([win.doc]);
		}));
		this.addCommand({
			id: 'toggle',
			name: 'Toggle the number gutter',
			callback: () => {
				const enabled = !this.settings.enabled;
				void this.update({ enabled }, enabled ? `Visual line numbers on (${this.settings.mode} mode).` : 'Visual line numbers off.');
			},
		});
		this.addCommand({
			id: 'cycle-mode',
			name: 'Cycle number mode',
			callback: () => {
				const mode = this.nextMode();
				void this.update({ mode }, `Visual line numbers set to ${mode} mode.`);
			},
		});
		for (const mode of MODES) {
			this.addCommand({
				id: `mode-${mode}`,
				name: `Use ${mode} numbers`,
				callback: () => void this.update({ mode, enabled: true }, `Visual line numbers set to ${mode} mode.`),
			});
		}
		this.initStatusBar();
		this.applySettings();
		this.app.workspace.onLayoutReady(() => {
			if (this.unloaded) return;
			void pro.refresh();
			this.registerInterval(window.setInterval(() => void pro.refresh(), PRO_TICK_MS));
		});
	}

	onunload(): void {
		this.unloaded = true;
		resetPro();
		this.pro = null;
		this.settingTab = null;
		this.statusBarEl = null;
		this.installed = false;
		this.extensions.length = 0;
		this.clearColors();
	}

	private initStatusBar(): void {
		const el = this.addStatusBarItem();
		el.addClass('mod-clickable');
		el.setAttr('role', 'button');
		el.setAttr('tabindex', '0');
		const activate = (): void => {
			if (!this.settings.enabled) {
				void this.update({ enabled: true }, `Visual line numbers on (${this.settings.mode} mode).`);
				return;
			}
			const mode = this.nextMode();
			void this.update({ mode }, `Visual line numbers set to ${mode} mode.`);
		};
		this.registerDomEvent(el, 'click', activate);
		this.registerDomEvent(el, 'keydown', (event: KeyboardEvent) => {
			if (event.key === 'Enter' || event.key === ' ') {
				event.preventDefault();
				activate();
			}
		});
		this.statusBarEl = el;
	}

	private updateStatusBar(): void {
		if (!this.statusBarEl) return;
		this.statusBarEl.setText(formatStatusLabel(this.settings.enabled, this.settings.mode));
		this.statusBarEl.setAttr('aria-label', formatStatusAriaLabel(this.settings.enabled, this.settings.mode));
	}

	private nextMode(): NumberMode {
		return nextNumberMode(this.settings.mode);
	}

	private async update(change: Partial<VisualLineNumbersSettings>, announcement?: string): Promise<void> {
		this.settings = normalizeSettings({ ...this.settings, ...change });
		await this.saveSettings();
		this.applySettings();
		if (announcement && !this.unloaded) new Notice(announcement);
	}

	/** Puts the settings into effect: installs or removes the gutter, sets the colors, redraws. */
	applySettings(): void {
		if (this.unloaded) return;
		const want = this.settings.enabled;
		if (want !== this.installed) {
			this.extensions.length = 0;
			if (want) this.extensions.push(this.buildExtension());
			this.installed = want;
			this.app.workspace.updateOptions();
		} else {
			refreshAll();
		}
		this.applyColors();
		this.updateStatusBar();
	}

	private buildExtension(): Extension {
		return gutterExtension({
			settings: () => effectiveSettings(this.settings, isPro()),
			noteProperty: (view: EditorView) => this.noteProperty(view),
		});
	}

	private noteProperty(view: EditorView): unknown {
		const info = fileOf(view);
		const file = info ? this.app.vault.getAbstractFileByPath(info.path) : null;
		if (!(file instanceof TFile)) return undefined;
		return this.app.metadataCache.getFileCache(file)?.frontmatter?.[NOTE_PROPERTY] as unknown;
	}

	/** The main window and each pop-out window. A CSS variable on the body of one window does not reach another window. */
	private documents(): Set<Document> {
		const docs = new Set<Document>();
		const rootDoc = this.app.workspace?.containerEl?.doc;
		if (rootDoc) docs.add(rootDoc);
		this.app.workspace?.iterateAllLeaves?.((leaf) => {
			const leafDoc = leaf?.view?.containerEl?.doc;
			if (leafDoc) docs.add(leafDoc);
		});
		return docs;
	}

	/** Pro colors are CSS variables on the body of each window. Without Pro, or with no color chosen, the theme color shows. */
	private applyColors(docs: Iterable<Document> = this.documents()): void {
		for (const doc of docs) {
			if (!doc?.body) continue;
			for (const [key, name] of COLOR_VARS) {
				const value = this.settings[key];
				if (isPro() && typeof value === 'string' && value !== '') doc.body.style.setProperty(name, value);
				else doc.body.style.removeProperty(name);
			}
		}
	}

	private clearColors(): void {
		for (const doc of this.documents()) {
			if (!doc?.body) continue;
			for (const [, name] of COLOR_VARS) doc.body.style.removeProperty(name);
		}
	}

	async loadSettings(): Promise<void> {
		this.settings = normalizeSettings((await this.loadData()) as Partial<VisualLineNumbersSettings> | null);
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
	}
}
