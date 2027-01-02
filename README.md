<!-- SPDX-FileCopyrightText: 2026-2027 VectorFrost contributors -->
<!-- SPDX-License-Identifier: GPL-3.0-or-later -->

# VectorFrost GTK

[![Version](https://img.shields.io/badge/version-v1.1.0-126E78)](https://github.com/obriante/VectorFrost-GTK/releases/tag/v1.1.0) [![Verification](https://github.com/obriante/VectorFrost-GTK/actions/workflows/verify.yml/badge.svg?branch=main)](https://github.com/obriante/VectorFrost-GTK/actions/workflows/verify.yml) [![AUR](https://img.shields.io/aur/version/vectorfrost-gtk-theme)](https://aur.archlinux.org/packages/vectorfrost-gtk-theme) [![License](https://img.shields.io/badge/license-GPL--3.0--or--later-147D72)](LICENSE)

Light and dark GTK 3 and GTK 4 styles with teal controls, subtle borders and high-contrast selections. Applications that provide their own styles, including many libadwaita apps, may look different. [VectorFrost Shell](https://github.com/obriante/VectorFrost-Shell) is available separately.

| GTK 3 · Light | GTK 4 · Dark |
| --- | --- |
| ![GTK 3 light widget gallery](screenshots/gtk3.png) | ![GTK 4 dark widget gallery](screenshots/gtk4.png) |

Both GTK versions support light and dark styling. These are native widget previews captured in an Arch Linux VM.

## Upgrade from 1.0.0

The GTK name stays `VectorFrost`. To keep the panel style after upgrading, install [VectorFrost Shell](https://github.com/obriante/VectorFrost-Shell) and select `VectorFrostPanel` in User Themes. The [combined 1.0.0 release](https://github.com/obriante/VectorFrost-GTK/releases/tag/v1.0.0) remains available. A per-user copy takes precedence over a system installation. Save any local edits and move the previous manually installed folder aside before replacing it. Use your package manager for files under `/usr/share`.

## Installation

Choose one method. Record your current theme before switching. Use GTK 3 or GTK 4. No GNOME Shell extension is required.

### Arch Linux via AUR

Review the [PKGBUILD](https://aur.archlinux.org/packages/vectorfrost-gtk-theme) and install with an AUR helper.

```sh
yay -S vectorfrost-gtk-theme
```

This installs `/usr/share/themes/VectorFrost/`. Activation is a separate step.

### Release ZIP

Download [VectorFrost-GTK-1.1.0.zip](https://github.com/obriante/VectorFrost-GTK/releases/download/v1.1.0/VectorFrost-GTK-1.1.0.zip) and [its checksum](https://github.com/obriante/VectorFrost-GTK/releases/download/v1.1.0/VectorFrost-GTK-1.1.0.zip.sha256) into the same directory. Verify the archive there.

```sh
sha256sum -c VectorFrost-GTK-1.1.0.zip.sha256
```

Continue only if the result is `OK`. Extract into `~/.local/share/themes/`. The ZIP already contains the `VectorFrost/` folder. Check that the destination does not exist before extracting.

### Manual installation from source

Run these commands from a regular account. Skip the first two commands if you already have the checkout. The copy creates `~/.local/share/themes/VectorFrost/`. Stop if that directory or a link with that name already exists.

```sh
git clone --branch v1.1.0 --single-branch https://github.com/obriante/VectorFrost-GTK.git
cd VectorFrost-GTK
mkdir -p ~/.local/share/themes
cp -R --no-clobber src/VectorFrost ~/.local/share/themes/
```

## Activation

In GNOME, save the first command's output and use the second to select the theme. Reopen a GTK application to see the changes.

```sh
gsettings get org.gnome.desktop.interface gtk-theme
gsettings set org.gnome.desktop.interface gtk-theme VectorFrost
```

Other desktops can select **VectorFrost** in their appearance settings.

## Removal

Restore the previous GTK theme using the saved name. For AUR installations, run `sudo pacman -R vectorfrost-gtk-theme`. For manual or ZIP installations, move only `~/.local/share/themes/VectorFrost/` to the Trash after checking for local edits.

## Development

Run `node tests/test_gtk.mjs` with Node.js from the project root. GitHub Actions also checks the stylesheets and JavaScript.

## Author and license

[Orazio Briante](AUTHOR) · [GPL-3.0-or-later](LICENSE)

Copyright © 2026–2027 VectorFrost contributors. Third-party applications and desktop elements visible in the screenshots retain their respective licenses.
