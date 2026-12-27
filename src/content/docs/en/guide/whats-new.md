---
title: What each release added
description: New features, improvements and notable fixes in every Iris release from v0.0.7 to v0.0.62.
iris: 0.0.62
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

A few lines per release on what changes for you. For the full technical list, see [GitHub Releases](https://github.com/Alpenl/iris/releases). For plugin API changes, see [Versions and changes](/iris-website/en/reference/versions/).

Iris checks for updates by itself. You can also check in Settings → About, or [download the installer](/iris-website/en/guide/install/) and install over the old version. Your settings and history stay.

## v0.0.62

2026-12-26 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.62)

- **Two subtitles at once**: drop a subtitle file on the upper half of the picture for the secondary track, or on the lower half for the primary one. Place the secondary track yourself or have it follow the primary. See [Two languages at once](/iris-website/en/guide/subtitles-audio/#two-languages-at-once).
- **Music and lyrics**: see the cover, artist, album and scrolling lyrics together. Click a line to jump to it, or press <kbd>V</kbd> to hide the lyrics. See [Music and lyrics](/iris-website/en/guide/playback/#music-and-lyrics).
- **A curve on the seek bar** shows where the sound is loud or quiet; you can turn it off. Sound settings add 5.1 and 7.1 output and audio passthrough.
- **Playlist**: a click previews, a double-click plays. Select several items and press <kbd>Delete</kbd> to take them off the list; the files on disk stay. ZIP and CBZ archives open like folders.
- **Notes** expand to sit alongside the video and subtitles. A plugin that wants to add to your notes has to ask each time. See [Take notes while you watch](/iris-website/en/guide/notes/).
- **Photos** can be [moved to the trash](/iris-website/en/guide/photos/#move-to-the-trash).
- **Sign-in and private plugins**: sign in with Google or GitHub to install plugins from your own private repositories. Playback and public plugins still need no account.
- **Usage data is on by default**: Iris now counts active installs and error types, never file names, paths or playback addresses. Turn it off in Settings → General → Account & diagnostics. See [Usage data](/iris-website/en/guide/privacy/#usage-data).
- Discover uses a new directory format, so v0.0.61 and earlier need an update before they can browse the community directory.
- Fixes occasional picture corruption with hardware decoding on Windows, and windows landing on another screen after fullscreen.

## v0.0.61

2026-12-25 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.61)

- **Settings opens in its own window.** Resize it, move it to another screen, and watch the effect as you change things.
- Drag a playlist row to reorder it, or drop files on the upper or lower half of a row to insert them before or after it.
- Leaving fullscreen with a double-click or <kbd>Esc</kbd> brings the window back to its earlier size and place.
- New installs use stereo output, so multichannel sound is mixed down and nothing goes missing on headphones. A channel setting you already chose stays.
- The presenter console can open the playlist, or switch to the current folder.
- Folders in the sidebar show covers from plugins, and long names stay readable.
- On Windows, choose Prefer Iris thumbnails when another app already provides video thumbnails.

## v0.0.60

2026-12-24 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.60)

- Drop files on the Playlist tab or its empty area to add them at the end, or on a row to insert them before it.
- <kbd>Alt</kbd><kbd>Shift</kbd><kbd>1</kbd>–<kbd>4</kbd> size the window to 0.5, 1, 1.5 or 2 times the video, and <kbd>Alt</kbd><kbd>Shift</kbd><kbd>0</kbd> fits it to the screen.
- With a photo open, Space goes to the next one, pauses an animation or stops a slideshow. Right-click to [set it as your desktop background](/iris-website/en/guide/photos/#set-as-desktop-background). Media details can be copied or saved as text.
- Finder and Windows File Explorer can [show video thumbnails](/iris-website/en/guide/getting-started/#show-video-thumbnails-in-your-folders). This is off by default.
- Choose [which playback settings stay when you change files](/iris-website/en/guide/playback/#what-stays-when-you-change-files). Also new: [portable mode](/iris-website/en/guide/install/#portable-mode), single-window mode, a speed step, and subtitles for audio files.
- Plays 8-bit and 10-bit AVS3 video with software decoding. AVS2 is still unsupported.
- On Windows, snapped windows are easier to drag away, and <kbd>F11</kbd> and <kbd>F12</kbd> switch displays while presenting.
- Danmaku scroll more steadily, and HLS live streams start faster.

## v0.0.59

2026-12-23 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.59)

- **Presenter console** (Windows): when you play fullscreen on another screen, a small console opens on the original one. Play and pause, seek, change volume and speed or switch files there, and your audience sees no messages. See [Play on another screen](/iris-website/en/guide/playback/#play-on-another-screen-windows).
- Double-clicking another photo while you view one opens a new window instead of replacing it. Opening Iris again from the desktop or Start menu uses an idle window, or a new one if there is none.
- The border of a pinned Media Info panel no longer turns orange; the pin shows whether it's pinned.

## v0.0.58

2026-12-23 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.58)

- Turn on Allow Simultaneous Multi-Window Playback in Settings → Playback → Video to play in several windows at once. By default, starting one still pauses the others.
- Drag the Media Info panel to move it, or double-click its top to put it back. Pin it and <kbd>Esc</kbd> no longer closes it. In fullscreen, <kbd>Esc</kbd> leaves fullscreen and keeps the panel open.
- WebDAV opens bigger folders and files with longer names.
- Fixes an occasional red flash while resizing a window on macOS.

## v0.0.57

2026-12-23 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.57)

- In fullscreen the controls always hide by themselves, so the picture fills the whole screen.
- Drag a picture that isn't zoomed in to move the window, in Standard windows too. On Windows, windows snap to screen edges and to other Iris windows; hold <kbd>Shift</kbd> to prevent that.
- Volume between 0 and 100% changes the way it does in browsers and most players, which makes low volumes easier to set.
- The title bar shows the video codec, such as H.264, HEVC or AV1.
- On Windows, photos at 1:1 look sharper, panoramas open in Iris's own viewer, and copied screenshots paste into more apps.

## v0.0.56

2026-12-22 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.56)

- Saving a screenshot also copies it to the clipboard. Turn that off in Settings → Playback.
- Volume boost goes up to 200%, from 150%, and can be turned on in the audio menu. Right-click the volume on the controls to go back to 100%.
- An action can have several shortcuts, up to four.
- Press <kbd>Shift</kbd><kbd>I</kbd> for the [Stats HUD](/iris-website/en/guide/playback/#media-info). Media Info lists average and live bitrate separately, and frames dropped by the output and by the decoder.
- Choose what happens After Playback right in the context menu. The speed menu on the controls can turn on hold to speed up and set its rate.

## v0.0.55

2026-12-22 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.55)

- With Hold Right Arrow for Temporary Speed on, hold <kbd>→</kbd> while playing to speed up, and let go to return; see [Speed](/iris-website/en/guide/playback/#speed).
- With Windowed Edge-Hover Sidebar on, resting the pointer on the window edge opens the sidebar.
- A Bottom Bar that is always visible sits below the picture and no longer covers it.
- Saved WebDAV servers show as soon as Iris starts, without waiting for the plugin to load.
- Updates on Windows are faster and no longer rely on PowerShell. Playback reads and writes the disk less.
- Fixes <kbd>Shift</kbd> + scroll not seeking when the system turns it into horizontal scrolling.

## v0.0.54

2026-12-21 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.54)

- When several dialogs are open, <kbd>Enter</kbd> and <kbd>Esc</kbd> act only on the top one.
- The names and descriptions of built-in presets follow the interface language.
- The plugin API moves to 0.1.1. Plugins that run on v0.0.43 need no update.

## v0.0.53

2026-12-21 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.53)

- In fullscreen on Windows, moving the pointer to the top edge of the screen shows a title bar to minimize, exit fullscreen or close.
- On Windows the picture stays visible while you resize the window, and Iris reopens where you left it. Fixes a possible crash when closing a photo.
- Older macOS versions can load the playback library that comes with Iris.
- A shuffled slideshow skips photos it can't open and goes on to the next one.
- When an update check fails, Iris says which step went wrong, and retries by itself after temporary network problems.

## v0.0.47–v0.0.52

2026-12-20 to 2026-12-21 · [All release notes](https://github.com/Alpenl/iris/releases)

These releases are mostly fixes:

- On Windows, the picture stays aligned with the window while you resize, move or restore it or switch virtual desktops, without repeated black flashes.
- Interrupted update downloads are retried, and a complete file is no longer reported as failed when the connection closes early.

## v0.0.46

2026-12-20 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.46)

- Video and audio equalizer changes stay when you change files or restart Iris.
- Once an [A-B loop](/iris-website/en/guide/playback/#a-b-loop) is set, the same shortcut moves whichever end is nearer. Clear the loop with <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>Shift</kbd><kbd>L</kbd>.
- Under Window & Controls, choose when the seek bar shows and when windows stay on top.
- With several displays on Windows, <kbd>F11</kbd> and <kbd>F12</kbd> or the buttons in the title bar go fullscreen on the display you choose.
- Subtitles can move down into the black bar below the picture. Settings explain which picture-based and ASS subtitles can be resized.

## v0.0.45

2026-12-20 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.45)

- On Windows, the picture stays aligned with the window when you minimize, restore or maximize it or switch virtual desktops.
- After a successful update, Iris removes old packages and partial downloads.

## v0.0.44

2026-12-20 · [Release notes](https://github.com/Alpenl/iris/releases/tag/v0.0.44)

- Playback positions and queue places from privacy mode no longer remain after you turn it off.
- When history, queue or similar files are damaged or changed by something else at the same time, Iris doesn't overwrite them.
- A click no longer lands on a different item when a list refreshes.
- The plugin API moves to 0.1.0. Plugins for v0.0.43 keep working.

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

This version moved the plugin API to 0.0.2, so plugins and themes built for 0.0.1 stopped working until their authors released new versions. v0.0.43 moved it again, to 0.0.3; see [Plugin versions and Iris versions](/iris-website/en/guide/plugins/#plugin-versions-and-iris-versions). The WebDAV and composition-guide plugins that come with Iris are already updated. Plugin authors, see [Upgrading from 0.0.1 to 0.0.2](/iris-website/en/plugins/overview/#upgrading-from-001-to-002).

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
