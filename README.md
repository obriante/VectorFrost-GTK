<!-- SPDX-FileCopyrightText: 2026-2027 VectorFrost contributors -->
<!-- SPDX-License-Identifier: GPL-3.0-or-later -->

# VectorFrost Theme

[![Version v1.0.0](https://img.shields.io/badge/version-v1.0.0-126E78)](https://github.com/obriante/VectorFrost-Theme/tree/v1.0.0) [![Verification](https://github.com/obriante/VectorFrost-Theme/actions/workflows/verify.yml/badge.svg?branch=main)](https://github.com/obriante/VectorFrost-Theme/actions/workflows/verify.yml) [![License GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or--later-147D72)](LICENSE) [![GNOME Shell 51](https://img.shields.io/badge/GNOME_Shell-51-4A86CF)](https://www.gnome.org/) [![GTK 3 and 4](https://img.shields.io/badge/GTK-3_and_4-326B6D)](https://www.gtk.org/)

Light GTK 3 and GTK 4 styling with teal accents and a matching GNOME Shell theme.

![VectorFrost Theme preview](screenshots/cover.png)

![GTK 3 widget sampler showing the VectorFrost theme on buttons, a switch, a slider and a progress bar.](screenshots/gtk.png)

GTK 3 widget sampler showing the VectorFrost theme on buttons, a switch, a slider and a progress bar.

![GNOME Classic with the VectorFrost panel, workspace indicator and dock.](screenshots/shell.png)

GNOME Classic with the VectorFrost panel, workspace indicator and dock.

![GNOME quick settings with VectorFrost styling for the panel indicators and controls.](screenshots/controls.png)

GNOME quick settings with VectorFrost styling for the panel indicators and controls.

![GNOME overview with the VectorFrost background blur behind the window previews.](screenshots/overview.png)

GNOME overview with the VectorFrost background blur behind the window previews. Captured in an Arch Linux VM running GNOME Classic 51.2 with the full VectorFrost profile.

## Install from a ZIP

On the [Releases page](https://github.com/obriante/VectorFrost-Theme/releases), choose `VectorFrost-Theme-1.0.0.zip` and its matching `.sha256` file when available. The **Source code** downloads use the project layout. For a source installation, follow the Arch Linux instructions below instead.

1. In the download directory, run `sha256sum -c VectorFrost-Theme-1.0.0.zip.sha256`. Continue only if it reports `OK`.
2. Save the output of `gsettings get org.gnome.desktop.interface gtk-theme`. Stop if `~/.local/share/themes/VectorFrost` exists or the path contains a symbolic link.
3. Extract the ZIP directly into `~/.local/share/themes/`. The archive contains the `VectorFrost/` directory.
4. Run `gsettings set org.gnome.desktop.interface gtk-theme VectorFrost` as your desktop user.

For the Shell, enable User Themes and select **VectorFrost**. The ZIP combines GTK and Shell in one directory. The source layout uses **VectorFrostPanel** for Shell and includes the optional Controls and Overview extensions separately.

To remove the ZIP installation, restore your previous theme settings and move only `~/.local/share/themes/VectorFrost` to the Trash. Choose one installation method per component.

## Install on Arch Linux

Use the [manual steps](#manual-installation) below with a regular account and the default home directory layout. For automated setup, use [VectorFrost Arch](https://github.com/obriante/VectorFrost-Arch). Both projects use the same paths. Choose one method per component.

### Prerequisites

Use an up-to-date Arch system and Git with SHA-256 repository support. `git clone` downloads the project and `cd` opens its directory. Skip those two steps if you already have the checkout open. Run `pacman` to install the required packages. The `--needed` flag skips up-to-date packages. Only package installation needs sudo.

```bash
git clone --branch v1.0.0 --single-branch https://github.com/obriante/VectorFrost-Theme.git
cd VectorFrost-Theme
sudo pacman -S --needed gtk3 gtk4 gnome-shell gnome-shell-extensions
```

### Manual installation

From a clean checkout, work in the project root as your desktop user. Check the destinations below first. Stop if a target exists or its path contains a symbolic link. Existing parent directories such as `~/.config` are fine.

Create the destination directories with `mkdir -p`, then copy the listed sources. The `-R` flag includes subdirectories and `--no-clobber` preserves existing files. Run the commands from the project root. Press Ctrl+H in Files to see hidden destinations.

```bash
mkdir -p ~/.local/share/themes ~/.themes ~/.local/share/gnome-shell/extensions
cp -R --no-clobber src/VectorFrost ~/.local/share/themes/
cp -R --no-clobber src/VectorFrostPanel ~/.themes/
cp -R --no-clobber src/vector-overview@local src/vector-controls@local ~/.local/share/gnome-shell/extensions/
```

| Source | Destination |
|---|---|
| `src/VectorFrost` | `~/.local/share/themes/VectorFrost` |
| `src/VectorFrostPanel` | `~/.themes/VectorFrostPanel` |
| `src/vector-controls@local` | `~/.local/share/gnome-shell/extensions/vector-controls@local` |
| `src/vector-overview@local` | `~/.local/share/gnome-shell/extensions/vector-overview@local` |

#### Manual verification

Record your previous settings and follow [Activate](#activate). Reopen a GTK application, inspect the panel and Quick Settings, then check the overview. Run `gnome-extensions list --active` to check optional extensions.

## Dependencies

The install command combines build and runtime requirements. Use the test packages when running checks locally.

| Role | Packages |
|---|---|
| Runtime | gtk3, gtk4, gnome-shell, gnome-shell-extensions |
| Build | None |
| Additional test packages | nodejs |

## Activate

The copy installs all four parts. Activate only the parts you want. Sign out and back in to GNOME Shell 51 before enabling extensions.

- **GTK 3 and 4** — record `gsettings get org.gnome.desktop.interface gtk-theme`, then run `gsettings set org.gnome.desktop.interface gtk-theme VectorFrost`. Applications that bundle their own styles may look different. Global CSS overrides stay in the Arch suite.
- **Shell** — run `gnome-extensions enable user-theme@gnome-shell-extensions.gcampax.github.com`, then `gnome-extensions prefs user-theme@gnome-shell-extensions.gcampax.github.com`. Record the current selection and select VectorFrostPanel.
- **Controls** — run `gnome-extensions enable vector-controls@local` for the lock screen clock, media controls, volume and brightness indicators.
- **Overview** — run `gnome-extensions enable vector-overview@local` to blur the overview background. The active workspace highlight also needs VectorFrostPanel.

Before removal, restore your previous GTK and Shell themes. Run `gnome-extensions disable vector-controls@local` and `gnome-extensions disable vector-overview@local` for extensions you enabled. Disable User Themes only if you enabled it for this theme.

## Manual removal

Close the component and undo the changes described under [Activate](#activate). Restore any previous settings and remove any shortcuts you added. Review the Destination column under [Manual installation](#manual-installation). Move only the files or component directories you installed to the Trash. Keep later edits and shared parent directories. Leave system packages installed.

## Testing

From the project root, run these checks with the listed dependencies installed.

```bash
node tests/test_theme.mjs
```

GitHub Actions checks the component sources. Follow the [manual verification steps](#manual-verification) to check desktop activation.

## Author and license

[Orazio Briante](AUTHOR)

Copyright © 2026–2027 VectorFrost contributors.

Original VectorFrost Theme material is available under the GNU General Public License, version 3 or any later version, without warranty. See [LICENSE](LICENSE) for the full terms. External applications, libraries, plugins and third-party elements visible in the screenshot retain their respective licenses.
