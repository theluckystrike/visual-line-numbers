# Visual Line Numbers

In relative, hybrid and dual mode, Visual Line Numbers puts a number on each display row in the editor gutter. A long paragraph that wraps onto five rows gets five numbers, not one. In relative and hybrid mode the numbers count rows from the cursor, so a counted Vim motion such as 5gj lands on the row that shows 5.

<img src="https://raw.githubusercontent.com/theluckystrike/visual-line-numbers/HEAD/docs/cursor-moves.gif" alt="The numbers in the gutter change as the cursor moves down a note with wrapped paragraphs and back up" width="720">

## Quick start

Paste this into a note.

```text
This is one long paragraph. The editor wraps it onto more than one row when the pane is narrow. Each row of it gets its own number in the gutter.
```

Enable the plugin and open a note in Live Preview or Source mode. The gutter shows next to the text. A long paragraph that wraps onto five rows gets five numbers, not one.

## Features

### A number on each wrapped row

Relative mode is the default. The row with the cursor shows 0. At a wrap boundary, the count follows the side on which the editor places the cursor. The rows above and below show how many rows away they are. A paragraph with four display rows shows four numbers.

<img src="https://raw.githubusercontent.com/theluckystrike/visual-line-numbers/HEAD/docs/relative-mode.png" alt="Relative numbers in the gutter next to a note with two wrapped paragraphs and a wrapped list item" width="720">

### Hybrid mode

Hybrid mode shows the document line number on the cursor row and distances on the other rows.

<img src="https://raw.githubusercontent.com/theluckystrike/visual-line-numbers/HEAD/docs/hybrid-mode.png" alt="Hybrid numbers with the line number 5 on the cursor row and distances on the other rows" width="720">

### Absolute mode

Absolute mode shows each document line number on its first row. Continuation rows have no number.

<img src="https://raw.githubusercontent.com/theluckystrike/visual-line-numbers/HEAD/docs/absolute-mode.png" alt="Absolute line numbers on the first row of each line, with no number on the wrapped rows" width="720">

### Both number columns

Dual mode shows document line numbers on the left and row distances on the right. The left column numbers the first row of each line. The right column counts each wrapped row, with 0 on the cursor row.

<img src="https://raw.githubusercontent.com/theluckystrike/visual-line-numbers/HEAD/docs/dual-mode.png" alt="Document line numbers on the left and distances from the cursor on each wrapped row on the right" width="720">

### Count folded lines (Pro)

Turn on "Count folded lines" and each line that a fold hides takes one count. The number of the row below a fold then matches the document lines between it and the cursor. With the option off, a fold counts as the one row that you see.

<img src="https://raw.githubusercontent.com/theluckystrike/visual-line-numbers/HEAD/docs/fold-aware.png" alt="Three folded sections with relative numbers 2, 9 and 14 because the hidden lines are counted" width="720">

### Highlight the current row (Pro)

The number of the cursor row is shown in bold, with a tinted background. It uses the accent color, or the hybrid cursor color if you chose one.

<img src="https://raw.githubusercontent.com/theluckystrike/visual-line-numbers/HEAD/docs/current-row.png" alt="The cursor row number highlighted in the gutter in hybrid mode" width="720">

### Motion hint (Pro)

Hover over a number to see the Vim motion that reaches that row, such as 5gj for a row five rows below the cursor, or 3gk for a row three rows above. Absolute mode shows no hint.

<img src="https://raw.githubusercontent.com/theluckystrike/visual-line-numbers/HEAD/docs/motion-hint.png" alt="The hint 5gj next to the number 5 in the gutter" width="720">

### Per-note property (Pro)

Add `visual-line-numbers: false` to the properties of a note to hide the gutter in that note. The other notes keep their gutter.

<img src="https://raw.githubusercontent.com/theluckystrike/visual-line-numbers/HEAD/docs/note-property.png" alt="A note with the property visual-line-numbers set to false" width="720">

### A color for each mode (Pro)

Choose one color for absolute numbers, one for relative numbers, and one for the line number on the cursor row in hybrid mode. Without a chosen color, the numbers use the theme.

<img src="https://raw.githubusercontent.com/theluckystrike/visual-line-numbers/HEAD/docs/mode-colors.png" alt="Relative numbers in blue and the hybrid cursor line number in orange" width="720">

## Install

1. Open "Settings → Community plugins" and turn off restricted mode.
2. Select "Browse", search for "Visual Line Numbers", then select "Install" and "Enable".
3. Open "Settings → Editor" and turn off "Show line numbers". Two gutters of numbers would show together.

To install by hand, copy `main.js`, `manifest.json` and `styles.css` from the latest release into `<vault>/.obsidian/plugins/visual-line-numbers/`. Then enable the plugin. You need Obsidian 1.13.4 or later. The automated tests run on desktop only.

## Usage

Enable the plugin and open a note in Live Preview or Source mode. The gutter shows next to the text.

The plugin adds these commands to the command palette.

- Toggle the number gutter turns the gutter on or off.
- Cycle number mode goes from absolute to relative to hybrid to dual and back.
- Use absolute numbers, Use relative numbers, Use hybrid numbers, and Use dual numbers set one mode directly.

On desktop, a status bar button shows the active gutter mode (or off). Select it, or press Enter or Space when focused, to cycle through modes or turn the gutter back on.

Turn on Vim key bindings in "Settings → Editor". With Vimrc Support, add `nmap j gj` and `nmap k gk` to your vimrc file. Then 5j moves five display rows to the row that shows the distance 5.

## Pro

The free version has the gutter, the four modes, the commands and the settings tab.

Pro adds counting of folded lines, the per-note property, the current row highlight, the motion hint and a color for each mode. Follow these steps to activate Pro.

1. Pick your plan on GitHub Sponsors with either [$29 once for lifetime Pro](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time) or [$9/mo monthly (cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring). A single $29 payment unlocks lifetime Pro with no recurring charge, while $9/mo gives full Pro access month to month and can be cancelled anytime.
2. Open the settings of Visual Line Numbers and select "Sign in with GitHub".
3. Paste the code at github.com/login/device and approve.

The status line then shows your GitHub login and the tier. If you sponsor after you sign in, select Refresh. See [Payment, account and network](#payment-account-and-network) for the check and offline limits.

## Settings

After a minor or major update, this plugin opens one What's new tab in the background. The tab and settings card suggest other NoteMods plugins and Zovo Chat and link to notemods.com for feedback ([privacy](https://notemods.com/privacy/)). The tab sends no data. Turn the tab off in Settings.

| Setting | What it does |
| --- | --- |
| Show the gutter | Turns the numbers on or off in the editor. |
| Number mode | Relative, hybrid, absolute or dual. |
| Count folded lines (Pro) | Each line hidden in a fold takes one count. |
| Per-note property (Pro) | Reads `visual-line-numbers: false` from the properties of a note. |
| Highlight the current row (Pro) | Bold number and tinted background on the cursor row. |
| Motion hint (Pro) | Hover text with the Vim motion that reaches a row. |
| Absolute, relative and hybrid cursor colors (Pro) | A color for each mode. Dual uses the absolute and relative colors, and the hybrid cursor color for the 0 on the cursor row. Reset colors goes back to the theme. |

Turn off a Pro setting and the plugin goes back to the free behavior at once. The settings tab also has the Pro section with sign in, status and Refresh.

## FAQ

### How does it count the rows?

When the editor draws a line, the plugin asks the editor where each display row of the line ends, with the public CodeMirror function `EditorView.moveToLineBoundary`. It does this only for the lines that the editor draws: the lines on screen and a margin around them. It measures again when the note, the scroll position or the window width changes. The plugin changes no Obsidian code and no internal object.

## NoteMods Pro

One sponsorship activates Pro in this plugin and across every NoteMods plugin. You can choose [$29 once for lifetime access](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time) (before the next tier moves to $49 and then $79) or [$9/mo monthly with cancel anytime](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring) on GitHub Sponsors.

| Plan | Price | Included |
| --- | --- | --- |
| Free | $0 | Core features with no account required |
| NoteMods Pro lifetime | $29 once (next tier $49, then $79) | All Pro features in this plugin and every NoteMods plugin forever |
| NoteMods Pro monthly | $9/mo (cancel anytime) | All Pro features in this plugin and every NoteMods plugin while active |

Browse the free [NoteMods tools](https://notemods.com/tools/), explore the [NoteMods starter vault](https://notemods.com/starter-vault/), or use the [quick install guide](https://notemods.com/install-now/) to get set up in minutes.

## Payment, account and network

The core features are free. Pro features need a GitHub Sponsors sponsorship of theluckystrike: $9 a month or more, or $29 once. A total payment of $29 meets the payment requirement for Pro without further payment. Sign-in and the checks below still apply. Your notes stay readable and editable with or without Pro.

[One payment turns on Pro in every NoteMods plugin](https://notemods.com/pro/).

GitHub handles the payment. Sponsor at https://notemods.com/pro/go?p=visual-line-numbers&s=readme. You need no account for the free features. Pro needs the GitHub account that sponsors.

Until you select "Sign in with GitHub" in the settings, Visual Line Numbers makes no network requests. Sign in uses the GitHub device flow. Visual Line Numbers sends its public client ID and the scope `read:user` to `https://github.com/login/device/code` and shows you a code. While you enter the code at https://github.com/login/device, it asks `https://github.com/login/oauth/access_token` every few seconds to check the sign-in status. The scope permits profile reads only. GitHub needs this access to show the sponsorship tier. It grants no repository scope and no write access.

After sign in, Visual Line Numbers sends one query to `https://api.github.com/graphql`. It checks if the signed-in account sponsors theluckystrike. It asks for the tier and the total payment to theluckystrike. The plugin reuses a successful check for 7 days. Failed checks can retry after 6 hours. Select Refresh to request an earlier check. It sends no note content, file names or other vault data, and it has no telemetry.

After a successful check, Pro can work offline for up to 14 days. Sign out or a negative sponsorship answer turns Pro off. The plugin stores the GitHub token through the secret storage API of Obsidian. It does not put the token in its saved settings or its local sponsorship data. The local storage of this device keeps your GitHub login, the tier and the time of the last check. Sign out clears the token. You can also revoke the access in your GitHub settings, under Applications.

## Support

Report bugs and ask for features in the GitHub issues of this repository. Add your Obsidian version, your number mode and a small sample note.

```
npm ci
npm run build
npm test
```

## License

MIT

## Community

Questions, bugs or plugin ideas? Talk to me and other Obsidian users in [Zovo Chat](https://t.me/+k2MM-BIc7SQ5OWM0) on Telegram. It has a topic for these plugins. You can also open an issue here.

## 30-second workflow quickstart

1. Turn off "Show line numbers" in Obsidian Settings under Editor, then enable Visual Line Numbers in Community plugins so only one gutter appears.
2. Open a note with wrapped paragraphs in Live Preview or Source mode and watch each display row show its relative distance from the cursor.
3. Run "Cycle number mode" from the command palette to switch between relative, hybrid, absolute, and dual gutters, then test a counted Vim jump like `5gj`.

## Free and Pro comparison

| Feature | Free | NoteMods Pro ($29 once or $9 monthly) |
| --- | --- | --- |
| Core plugin workflow | Included | Included |
| Saved presets and Pro options | Limited | Included across all 278+ NoteMods plugins |
| Activation method | None needed | Instant GitHub sign-in with no license keys |
| Obsidian Starter Vaults | [35 free Starter Vaults](https://notemods.com/starter-vault/) | [35 free Starter Vaults](https://notemods.com/starter-vault/) |

- [Get lifetime Pro ($29 once)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time)
- [Sponsor monthly Pro ($9/mo, cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring)
- [Try 60 free Obsidian browser tools](https://notemods.com/tools/)
- [Download 35 Obsidian Starter Vaults](https://notemods.com/starter-vault/)

## Need a custom Obsidian plugin for work

If your team needs tailored vault automation or a private workflow plugin, see [NoteMods custom builds](https://notemods.com/custom/) for a $199 tweak, a $999 sprint, or a $9,999 same-day dedicated build. For ready-made plugins across the full catalog, [NoteMods Pro](https://notemods.com/pro/) is $9/mo monthly or $29 lifetime.
