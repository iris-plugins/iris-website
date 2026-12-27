---
title: View photos
description: Browse, zoom, the gallery, side-by-side comparison, ratings and color labels, copying originals, moving photos to the trash, slideshows, EXIF, wide-gamut color and remote photos.
iris: 0.0.62
---

Open a photo or a whole folder, then move through it with the arrow keys. If you're already viewing a photo, double-clicking another one in your file manager opens a new window (from v0.0.59). Photos and videos can share a folder; the sidebar can filter by type.

From v0.0.41, local photos in common formats open in Iris's own viewer: a preview appears first, then the detail loads. For a format, size or color profile it doesn't support, Iris hands the photo to mpv instead, keeping rotation, flips and privacy choices. On Windows, large WebP, BMP and single-page TIFF images open faster from v0.0.43. From v0.0.57 panoramas use Iris's own viewer too, and photos at 1:1 look sharper.

## Browse

![Viewing a photo, with the filmstrip at the bottom and photo details on the left](../../../../assets/shots/photos-en.webp)

| Action | Key or mouse |
|---|---|
| Previous / next photo (skipping videos) | <kbd>←</kbd> <kbd>→</kbd> |
| Previous / next file (including videos) | <kbd>Page Up</kbd> <kbd>Page Down</kbd> |
| Zoom in / out | Scroll, pinch on a trackpad, or <kbd>=</kbd> <kbd>-</kbd> |
| Move around | Drag when zoomed in |
| Next photo; pauses or resumes an animation or slideshow | <kbd>Space</kbd> (from v0.0.60) |
| Switch between fit and 1:1 | <kbd>Alt</kbd><kbd>I</kbd> (<kbd>Space</kbd> in v0.0.59 and earlier) |
| 1:1 centered on the pointer | Double-click |
| Fit to window | <kbd>0</kbd> |
| Peek at 1:1 or the whole photo | Hold <kbd>Z</kbd> |
| Keep zoom and position between photos | <kbd>K</kbd> |
| Rotate 90° | <kbd>R</kbd> / <kbd>Shift</kbd><kbd>R</kbd> |
| Flip horizontally / vertically | <kbd>H</kbd> / <kbd>Shift</kbd><kbd>H</kbd> |
| Show or hide the filmstrip | <kbd>G</kbd> |
| Photo info and filters | <kbd>I</kbd> |
| Favorite | <kbd>S</kbd> |

Zoom is centered on the pointer. Click the zoom percentage on the controls to pick a scale, or to fit a long image to the window width. For transparent images, choose a dark, light or checkerboard background. Rotating and flipping change only what you see, never the file.

Local GIF, APNG and animated WebP files loop on their own; press <kbd>Space</kbd> to pause or resume. Supported local RAW and JPEG XL files can be previewed too.

Open a ZIP or CBZ archive to go through the pictures inside without unpacking it (from v0.0.62). You can view what's inside but not change it.

## Gallery

Press <kbd>Shift</kbd><kbd>G</kbd> to lay out the current set of photos as a grid (from v0.0.38). Press <kbd>Enter</kbd> or double-click to open one, and <kbd>Esc</kbd> to go back to where you were. A local folder can be sorted by date taken.

## Compare side by side

Press <kbd>C</kbd> to keep the current photo on the left while you browse other local photos from the same folder on the right (from v0.0.38). Both sides zoom and pan together, so you can compare details.

## Ratings, color labels and rejects

While picking photos you can mark them (from v0.0.38):

| Action | Key |
|---|---|
| Rate 1–5 stars | <kbd>1</kbd>–<kbd>5</kbd> |
| Clear the rating | <kbd>X</kbd> |
| Mark or unmark as rejected | <kbd>Shift</kbd><kbd>X</kbd> |
| Undo / redo | <kbd>⌘</kbd><kbd>Z</kbd> / <kbd>⌘</kbd><kbd>⇧</kbd><kbd>Z</kbd> (<kbd>Ctrl</kbd> on Windows) |

With the mpv Classic shortcut scheme, <kbd>1</kbd> shows 1:1, so ratings use <kbd>⌘</kbd> / <kbd>Ctrl</kbd> with the number keys instead.

Ratings, color labels and rejects are kept in your profile and **never change the original files**. In the panel that <kbd>I</kbd> opens you can set a color label, filter by rating or color, hide rejected photos, and choose to move to the next photo after rating.

## Copy originals

Right-click a photo to copy the image itself, copy the file, or copy all the originals in the current filter to a folder (from v0.0.38). If the folder already has a file with the same name, Iris gives the new one a different name instead of overwriting.

## Move to the trash

While viewing a photo, press <kbd>Delete</kbd> (<kbd>⌦</kbd> on macOS, that is <kbd>fn</kbd><kbd>⌫</kbd>), or choose Move to Trash from the context menu (from v0.0.62). On Windows it goes to the Recycle Bin.

:::caution
**Iris doesn't ask first**; the file moves right away. If it was a mistake, restore it from the system trash or Recycle Bin.
:::

This works only for photos on this computer, not for photos on WebDAV, on network shares, from plugins or inside archives, and not in privacy mode.

## Set as desktop background

Right-click a local photo and choose Set as Desktop Background (from v0.0.60).

## Slideshow

Press <kbd>P</kbd> to start or pause, or <kbd>Shift</kbd><kbd>P</kbd> to shuffle. Each photo stays for 3, 5 or 10 seconds. Choose under More on the controls; the default is 5. The timer starts once the photo is ready, and zooming in pauses the slideshow. When shuffling, photos that can't be opened are skipped (from v0.0.53).

## Photo info

Press <kbd>I</kbd> for the size, color space, camera, lens, exposure and date taken, read from EXIF. When only a reduced preview could be read, the info says so. You can copy everything, or click Save Details… to save it as a text file (from v0.0.60).

## Color

Iris reads the ICC profile embedded in a photo and shows wide-gamut photos correctly for your display. HEIC photos are turned the right way up.

## Remote photos

Photos on WebDAV or behind a link aren't downloaded whole just to read their details: Iris reads the first 256 KiB, then fetches more pieces only if it needs them.

## Privacy mode

In [privacy mode](/iris-website/en/guide/privacy/#privacy-mode), ratings, color labels and rejects are hidden, and photos can't be marked, copied or moved to the trash.

## Change the defaults

Settings → Playback → Photo View sets whether photos open fitted or at 1:1, whether double-click toggles 1:1 or follows the video double-click setting, and whether the filmstrip shows by default. Change the keys in Settings → Shortcuts; see [Shortcuts](/iris-website/en/guide/shortcuts/).
