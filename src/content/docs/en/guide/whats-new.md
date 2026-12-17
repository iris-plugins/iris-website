---
title: What each release added
description: New features, improvements and notable fixes in every Iris release from v0.0.7 to v0.0.43.
iris: 0.0.43
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

A few lines per release on what changes for you. For the full technical list, see [GitHub Releases](https://github.com/Alpenl/iris/releases). For plugin API changes, see [Versions and changes](/iris-website/en/reference/versions/).

Iris checks for updates by itself. You can also check in Settings → About, or [download the installer](/iris-website/en/guide/install/) and install over the old version. Your settings and history stay.

## v0.0.43

2026-12-17 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.43)

**Plugins need updates**

Iris's plugin API moves to 0.0.3. Plugins and themes built for an older API work again only once their authors release new versions. Check for updates in Settings → Plugins and **don't uninstall first**: updating keeps your accounts and settings. See [Plugin versions and Iris versions](/iris-website/en/guide/plugins/#plugin-versions-and-iris-versions). The WebDAV and composition-guide plugins that come with Iris are already updated.

**Playback and photos**

- When one window starts playing video or audio, the others pause. You can still browse photos and animations while music plays.
- Turn on Dock Precision Controls in Settings → Appearance → Window & Controls to get frame-step and [A-B loop](/iris-website/en/guide/playback/#a-b-loop) buttons in the controls. The Study preset turns them on. The More menu and the video's context menu can step frames too.
- Local files start loading while Iris prepares a new window. On Windows, large WebP, BMP and single-page TIFF images open faster, and very wide or tall images fit the window more reliably.

**Workbenches and recovery**

- A plugin can provide a [custom workbench](/iris-website/en/guide/plugins/#use-a-custom-workbench) that gives a window a different interface. You confirm before switching, and moving the pointer to the top of the window lets you exit. Playback keeps its position.
- If a plugin stops Iris from opening, start in [Safe Mode](/iris-website/en/guide/troubleshooting/#a-plugin-stops-iris-from-opening) and disable or uninstall it.

## v0.0.42

2026-12-14 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.42)

- Lists from Bilibili and other plugins keep your place and keyboard focus when the next page loads. They no longer jump back to the playing item or the first row.
- Load more shows its progress in place, without pushing the list down.

## v0.0.41

2026-12-13 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.41)

v0.0.40 was never published, so you can update straight from v0.0.39.

**Plugins need updates**

Iris's plugin API moves to 0.0.2. Plugins and themes built for the old API work again only once their authors release new versions; installed ones still appear on the Installed tab but don't run. See [Plugin versions and Iris versions](/iris-website/en/guide/plugins/#plugin-versions-and-iris-versions). The WebDAV and composition-guide plugins that come with Iris are already updated. Plugin authors, see [Upgrading from 0.0.1 to 0.0.2](/iris-website/en/plugins/overview/#upgrading-from-001-to-002).

**Photos and playback**

- Supported local photos open in Iris's own viewer by default: a preview first, then the detail. For a format, size or color profile it doesn't support, Iris uses mpv instead.
- Switching to mpv keeps rotation, mirroring and privacy choices. Changing shortcut schemes keeps your custom navigation keys, so turning the page no longer rates a photo by mistake.
- Frameless windows fit the video even when its size arrives late. Resizing the window yourself cancels the pending adjustment.

**Controls and plugins**

- Narrow windows move plugin buttons into the More menu. Short windows scroll the form field you're filling into view.
- Switching sign-in methods in the WebDAV form keeps what you typed and clears outdated connection results. Testing a connection again no longer blocks saving.
- A plugin update waits until no window is still playing from that plugin before replacing it.

**Settings and updates**

- The Dual Row controls are retired; if you used them, you get Bottom Bar instead.
- If a preset can't be read, Iris keeps the original file, loads the other presets as usual and doesn't export an incomplete backup.
- Importing a full backup as a shortcuts file leaves your shortcuts unchanged.
- Iris checks the downloaded app again before installing an update. On macOS, the first update to this release may ask for keychain access; see [Updates](/iris-website/en/guide/install/#updates).

## v0.0.39

2026-12-13 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.39)

- The button next to the workspace picker switches between standard and frameless windows. The top bar shows in full on the home screen and while the sidebar is docked; when you watch media on its own, it appears only when the pointer reaches the top, without moving the picture.
- Switching to frameless or closing a docked sidebar fits the window to the video once, removing the space the sidebar left. Your Fit Window to Video setting is unchanged.
- In narrow windows the sidebar opens as a drawer, and opening or closing it leaves the window size alone.
- The sidebar button is on the same side of the top bar in both window modes.

## v0.0.38

2026-12-13 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.38)

v0.0.36 and v0.0.37 were never published, so you can update straight from v0.0.35. This release is mostly about [viewing photos](/iris-website/en/guide/photos/).

**Browse and compare**

- <kbd>Shift</kbd><kbd>G</kbd> opens the photo gallery. Press Enter or double-click to open a photo, and <kbd>Esc</kbd> to go back to where you were.
- The arrow keys move between photos only, without jumping into videos; <kbd>Page Up</kbd> <kbd>Page Down</kbd> include other media. <kbd>Shift</kbd><kbd>P</kbd> plays a shuffled slideshow.
- Double-click a detail for a 1:1 view. Click the zoom percentage to pick a scale or fit a long image to the window width. Transparent images can have a dark, light or checkerboard background.
- <kbd>C</kbd> compares two photos from the same folder side by side, zooming and panning both together. Hold <kbd>Z</kbd> to peek at 1:1 or the whole photo, and press <kbd>K</kbd> to keep zoom and position between photos.
- GIF, APNG and animated WebP loop on their own; Space pauses them. Supported RAW and JPEG XL files can be previewed.

**Pick and copy**

- <kbd>1</kbd>–<kbd>5</kbd> rate a photo, <kbd>X</kbd> clears the rating and <kbd>Shift</kbd><kbd>X</kbd> marks it as rejected, with undo and redo. Marks stay in Iris and never change the originals.
- <kbd>I</kbd> opens the info panel, where you can filter by rating or color label and hide rejects. Right-click to copy the image or the file, or copy all the filtered originals to a folder.

**Playback and more**

- [Skip intros and outros by folder](/iris-website/en/guide/playback/#skip-intros-and-outros). Thanks to [309316640](https://github.com/309316640) for the suggestion ([#250](https://github.com/Alpenl/iris/issues/250)).
- Rapid clicks and drags on the timeline go to the last place you chose.
- If Iris quits during a backup import, the next launch tries to restore your previous settings; see [Back up](/iris-website/en/guide/privacy/#back-up-or-move-to-another-computer).
- On macOS and Windows, the always-on-top button matches the window buttons next to it.

## v0.0.35

2026-12-12 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.35)

This release keeps your data safer and fixes several interface problems.

**Queue and privacy**

- The queue and local playlists hold up to 10,000 items, and Iris tells you when a change can't be saved.
- Windows no longer overwrite each other's changes to the queue.
- Leaving [privacy mode](/iris-website/en/guide/privacy/#privacy-mode) brings back the queue you had before.

**Settings, backup and updates**

- If a settings file can't be read, Iris stops writing to it instead of overwriting it. After a failed save, click Retry Save.
- A failed import puts your original files back and says which part didn't work. Backups from v0.0.11 can be imported.
- On macOS, a failed update puts the previous version back.

**Playback and windows**

- The media info panel no longer overlaps the top buttons. Thanks to [loulounoa9527](https://github.com/loulounoa9527) for the report ([#245](https://github.com/Alpenl/iris/issues/245)).
- The blue always-on-top button on macOS now sits next to the red, yellow and green ones, and their symbols appear together.
- The controls fit at larger interface sizes.
- If something under Continue Watching needs a plugin you don't have, Iris offers to install it or remove the item.

## v0.0.34

2026-12-12 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.34)

- **Four interface sizes**: Small, Standard, Large and Extra large. Text, icons and buttons change together. Use <kbd>⌘</kbd> / <kbd>Ctrl</kbd> with <kbd>=</kbd> <kbd>-</kbd> <kbd>0</kbd>. See [Interface size](/iris-website/en/guide/appearance/#interface-size).
- The Windows icon fills its canvas, so it no longer looks small on the taskbar and desktop. Thanks to [ACKLITS](https://github.com/ACKLITS) for the report ([#241](https://github.com/Alpenl/iris/issues/241)).
- A batch of fixes for updates, WebDAV, HLS and privacy mode.

![The four interface sizes at the top of Settings → Appearance](../../../../assets/shots/set-appearance-en.webp)

## v0.0.33

2026-12-11 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.33)

- Switching to the frameless window fits it to the video once, removing the black bars.
- Updates install much faster on Windows.

## v0.0.32

2026-12-11 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.32)

- A title bar button switches between the standard and frameless window.
- Settings → About links to the repository, the plugins and the issue tracker.

## v0.0.31

2026-12-11 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.31)

- **Choose the window and the controls separately**: a standard or frameless window with bottom-bar, floating or dual-row controls. <kbd>⌘</kbd><kbd>⇧</kbd><kbd>B</kbd> / <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>B</kbd> toggles frameless. See [Window and controls](/iris-website/en/guide/appearance/#window-and-controls).
- Themes can only suggest a layout. Nothing changes until you click Apply.
- A plugin's buttons appear only while you play something from that plugin.

![Frameless window with floating controls](../../../../assets/shots/floating-en.webp)

## v0.0.30

2026-12-11 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.30)

- **Privacy mode** neither records nor shows what you played. Toggle it with <kbd>⌘</kbd><kbd>⇧</kbd><kbd>N</kbd> / <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>N</kbd>.
- **Seek bar preview**: rest the pointer on the seek bar to see that moment. Local videos get thumbnails in the sidebar.
- **WebDAV servers in the sidebar**: Iris tests the connection when you add one, and explains what to do if it fails. See [WebDAV storage](/iris-website/en/guide/sidebar/#webdav-storage).
- In narrow windows the sidebar becomes a drawer over the picture. Watched episodes are dimmed.
- Double-click and middle click can open a file.
- Developer mode for plugins works in release builds, and the community directory is open to every author.

## v0.0.29

2026-12-11 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.29)

- **A new sidebar** with two pages, Playlist and Browse, instead of four tabs. See [Sidebar](/iris-website/en/guide/sidebar/).
- Previous and Next stay within what you're playing, so looking around other folders doesn't interrupt it.

![The Browse page in the sidebar](../../../../assets/shots/browse-en.webp)

## v0.0.28

2026-12-10 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.28)

- Iris reopens faster after an update.
- A clear message when a plugin is too old.

## v0.0.27

2026-12-10 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.27)

- **Five playback modes**: Pause at End, Play Next, Repeat All, Repeat One and Shuffle, plus Pause After Current. See [When a file ends](/iris-website/en/guide/playback/#when-a-file-ends).
- Discover now uses the community plugin directory.

## v0.0.26

2026-12-10 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.26)

- **Several windows**: <kbd>⌘</kbd><kbd>N</kbd> / <kbd>Ctrl</kbd><kbd>N</kbd> opens another one, and each plays on its own.
- A preset can give the whole sidebar to one plugin.
- Online video from plugins starts faster.
- A blue always-on-top button on macOS, a slimmer title bar on Windows, and a new icon.

## v0.0.25

2026-12-09 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.25)

- Two list styles in the sidebar: large covers and compact rows.
- The sidebar's width follows the window.
- The controls appear as soon as the pointer reaches them and hide as soon as it leaves.

## v0.0.24

2026-12-08 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.24)

- Fixes a crash with long Chinese text, and makes Iris faster and steadier overall.

## v0.0.23

2026-12-08 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.23)

- **Workspace presets** switch a whole layout and playback settings in one step. Plugins can bring their own. See [Workspace presets](/iris-website/en/guide/appearance/#workspace-presets).

## v0.0.22

2026-12-08 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.22)

- The sidebar gets a search box, filters by type and keyboard selection.
- The controls give unused space to the seek bar and buttons.

## v0.0.21

2026-12-07 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.21)

- Frameless windows have window buttons on both macOS and Windows.
- Fixes video lagging behind when the sidebar opens or closes.

## v0.0.20

2026-12-07 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.20)

- Videos opened from plugins play right away, and the previous sound stops first.
- Fixes the background showing while resizing windows on Windows.

## v0.0.19

2026-12-07 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.19)

- **Fine speed control**: a tap changes the speed by 0.01×, and holding the key speeds up the change.

## v0.0.18

2026-12-07 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.18)

- **Smaller updates**: Iris downloads only what changed, about 85% less.
- A portable zip for Windows.

## v0.0.17

2026-12-07 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.17)

- **Fit Window to Video**: the window takes the video's shape and keeps it while you resize.

## v0.0.16

2026-12-07 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.16)

- Security hardening, and fixes for playing WebDAV folders and updating the portable Windows version.

## v0.0.15

2026-12-07 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.15)

- Display fixes for menus, buttons and dividers.

## v0.0.14

2026-12-07 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.14)

- **A minimal frameless look** where the picture fills the window.
- Reorganized settings, with Installed, Discover and Permissions pages for plugins.
- <kbd>Enter</kbd> cycles through window sizes.
- A shortcut that restores the default look if the interface ever gets into a mess.
- Window buttons and menus are the system's own, with Snap Layouts on Windows.

## v0.0.13

2026-12-05 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.13)

- Choose whether Iris reopens the last window or starts centered at the default size.
- Plugin lists load more as you reach the end.
- Fixes for fullscreen and the taskbar on Windows.

## v0.0.12

2026-12-04 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.12)

- Choose a style for the controls, such as floating or dual row.

## v0.0.11

2026-12-04 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.11)

This release includes everything from v0.0.8–v0.0.10, which weren't released separately.

- **Backup and restore** for settings, shortcuts, presets and bookmarks in one file.
- **English interface**, switchable at any time.
- **Shortcuts**: four schemes (Iris, mpv, PotPlayer, IINA) with search, rebinding, import and export.
- **Mouse and gestures** you can customize.
- **Finer sound and picture settings**: subtitle styles, audio and video equalizers, and HDR details in the media info.
- **Playlists**: import and export m3u, and a queue that survives a restart.
- **Time markers** can be exported, and the command palette jumps to chapters and markers.
- Photo slideshows, and jumping to a time.
- Search in Settings.

## v0.0.7

2026-12-02 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.7)

- **Default player**: associate file types and double-click to open them in Iris.

## Earlier releases

v0.0.2 to v0.0.6 laid the groundwork: playing video, audio and photos, installers for macOS and Windows, sandboxed plugins and in-app updates. See [GitHub Releases](https://github.com/Alpenl/iris/releases).

To upgrade from v0.0.6 or earlier, download and install once by hand. After that, Iris updates itself.
