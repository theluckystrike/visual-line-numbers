import { describe, expect, it } from 'vitest';
import { Setting } from 'obsidian';
import { App } from 'obsidian-test-mocks/obsidian';
import {
	PRO_BRAT_CTA_TEXT,
	PRO_MONTHLY_CHECKOUT_URL,
	PRO_SPONSOR_CHECKOUT_URL,
	PRO_VALUE_ACTIVATION_NOTE,
	PRO_VALUE_COMPARE_CTA_TEXT,
	PRO_VALUE_CTA_TEXT,
	PRO_VALUE_HEADLINE,
	PRO_VALUE_MONTHLY_ARIA_LABEL,
	PRO_VALUE_MONTHLY_CTA_TEXT,
	PRO_VALUE_PRIMARY_ARIA_LABEL,
	renderProValueCard,
} from '../src/license/github-obsidian';
import VisualLineNumbersPlugin from '../src/main';
import { VisualLineNumbersSettingTab } from '../src/settings';
import manifest from '../manifest.json';

function fakePro(active: boolean) {
	return {
		isPro: () => active,
		hasToken: () => active,
		isChecking: () => false,
		getState: () => ({ status: active ? 'pro' : 'signed-out', lastAttemptAt: 0 }),
		onChange: () => () => undefined,
	};
}

describe('ProValueCard in settings', () => {
	it('renders the Pro value card when free and hides it when Pro', () => {
		const app = App.createConfigured__({ files: { 'a.md': '' } });
		const plugin = new VisualLineNumbersPlugin(app as never, manifest as never);
		const tab = new VisualLineNumbersSettingTab(app as never, plugin);
		const row = tab.getSettingDefinitions().find((item) => 'name' in item && item.name === 'Pro catalog value');
		expect(row).toBeDefined();
		if (!row || !('render' in row) || !row.render || !('visible' in row) || !row.visible) throw new Error('Missing Pro value card row');
		expect(row.visible()).toBe(true);
		const setting = new Setting(document.createElement('div'));
		row.render(setting, {} as never);
		expect(PRO_VALUE_HEADLINE).toBe('One $29 payment unlocks lifetime Pro across 278+ NoteMods plugins');
		expect(setting.settingEl.textContent).toContain(PRO_VALUE_HEADLINE);

		const primaryLink = setting.settingEl.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-cta-primary');
		expect(primaryLink?.getAttribute('href')).toBe(PRO_SPONSOR_CHECKOUT_URL);
		expect(primaryLink?.getAttribute('href')).toContain('tier_id=690565');
		expect(primaryLink?.getAttribute('href')).toContain('frequency=one-time');
		expect(primaryLink?.textContent).toBe(PRO_VALUE_CTA_TEXT);
		expect(primaryLink?.textContent).toBe('Unlock lifetime Pro ($29 once)');
		expect(primaryLink?.getAttribute('aria-label')).toBe(PRO_VALUE_PRIMARY_ARIA_LABEL);

		const monthlyLink = setting.settingEl.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-cta-monthly');
		expect(monthlyLink?.getAttribute('href')).toBe(PRO_MONTHLY_CHECKOUT_URL);
		expect(monthlyLink?.getAttribute('href')).toContain('tier_id=690564');
		expect(monthlyLink?.getAttribute('href')).toContain('frequency=recurring');
		expect(monthlyLink?.textContent).toBe(PRO_VALUE_MONTHLY_CTA_TEXT);
		expect(monthlyLink?.getAttribute('aria-label')).toBe(PRO_VALUE_MONTHLY_ARIA_LABEL);

		const features = setting.settingEl.querySelectorAll('ul.pf-pro-value-card-features li');
		expect(features).toHaveLength(3);

		const compareLink = setting.settingEl.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-cta');
		expect(compareLink?.getAttribute('href')).toBe('https://notemods.com/pro/go?p=visual-line-numbers&s=settings');
		expect(compareLink?.textContent).toBe(PRO_VALUE_COMPARE_CTA_TEXT);

		const bratLink = setting.settingEl.querySelector<HTMLAnchorElement>('a.pf-pro-value-card-brat');
		expect(bratLink?.textContent).toBe(PRO_BRAT_CTA_TEXT);
		expect(bratLink?.textContent).toBe('Install 141+ Bases and MCP plugins via BRAT');

		const activationNote = setting.settingEl.querySelector('p.pf-pro-value-card-activation');
		expect(activationNote?.textContent).toBe(PRO_VALUE_ACTIVATION_NOTE);

		plugin.pro = fakePro(true) as never;
		expect(row.visible()).toBe(false);
	});

	it('omits the feature list when proFeatures is not provided', () => {
		const container = document.createElement('div');
		renderProValueCard(container, { pluginId: 'visual-line-numbers' });
		expect(container.querySelector('ul.pf-pro-value-card-features')).toBeNull();
	});
});
