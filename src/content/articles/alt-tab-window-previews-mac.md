---
title: "Alt-Tab on a Mac: how to switch between windows, not apps"
metaTitle: "Alt-Tab on Mac: Switch Windows With Previews"
metaDescription: "Command-Tab switches apps, not windows. The built-in Mac shortcuts for switching windows, and how to get Windows-style Alt-Tab with live window previews."
blurb: "Coming from Windows, Command-Tab is a surprise: it takes you to an app, not to the window you wanted. Here are the Mac's own window shortcuts, and how to get a real window switcher with previews."
topic: "Mac windows"
datePublished: "2026-12-20"
dateModified: "2026-12-20"
image:
  src: "/blog/alt-tab-window-previews-mac.webp"
  alt: "PrecisDesk's Switcher settings on a Mac: window thumbnails grouped by app, search, and several switcher shortcuts"
  width: 1600
  height: 900
ogImage: "/og/alt-tab-window-previews-mac.jpg"
app: "precisdesk"
appNote: "A window switcher with live previews, window snapping and saved layouts, alongside screenshots and screen recording with system audio, for macOS 14 or later. On the Mac App Store, or as a 7-day free trial from this site."
related: []
faq:
  - q: "What is Alt-Tab on a Mac?"
    a: "The closest built-in shortcut is Command-Tab, but it switches between apps, not individual windows. To move between windows of the same app, use Command-` (the key above Tab on a US keyboard)."
  - q: "How do I see all windows of an app on a Mac?"
    a: "Press Command-Tab, keep holding Command, move to the app, then press the Down Arrow. That opens App Exposé, which shows all of that app's windows. Mission Control (Control-Up Arrow) shows every open window on the current desktop."
  - q: "Why doesn't Command-` work?"
    a: "It's tied to the key above Tab, so it differs on non-US keyboards, and it only cycles windows of the app you're in. It also skips minimized windows. Check the shortcut in System Settings > Keyboard > Keyboard Shortcuts > Keyboard (Move focus to next window)."
  - q: "Is there a free Alt-Tab app for Mac?"
    a: "AltTab is a free, open-source app that adds a Windows-style switcher. PrecisDesk's Switcher does the same job inside a wider app that also takes screenshots, records the screen and snaps windows."
  - q: "Why does a window switcher need the Screen Recording permission?"
    a: "To show live thumbnails of other apps' windows, the switcher has to capture what they look like, and macOS treats that as screen capture. Switching to a window also needs the Accessibility permission."
---

On Windows, Alt-Tab shows every open window and you pick one. On a Mac, Command-Tab shows every open **app**. Pick Safari and you land on whichever Safari window was last in front, which may not be the one you wanted out of the six that are open.

The Mac does have window-level shortcuts. They're just spread over several keys. Here's what's built in, and how to get a real Alt-Tab with previews.

## The built-in shortcuts

| Shortcut | What it does |
|---|---|
| **Command-Tab** | Switch between apps |
| **Command-`** (key above Tab) | Next window of the current app |
| **Shift-Command-`** | Previous window of the current app |
| **Command-Tab, then Down Arrow** | Show all windows of the highlighted app (App Exposé) |
| **Control-Up Arrow** | Mission Control: every window on the current desktop |
| **Control-Down Arrow** | All windows of the front app |

The most useful trick is the third one from the bottom. Hold Command, tap Tab until the app you want is highlighted, then press the Down Arrow without letting go of Command. You get that app's windows laid out side by side, and you can click the one you want.

## Where the built-in ones fall short

- **Two steps instead of one.** You pick an app, then a window.
- **No search.** With many windows open you scan by eye.
- **Minimized windows are awkward.** Command-` skips them.
- **The key moves.** Command-` depends on the key above Tab, which isn't the same on every keyboard layout.

If you work in one app at a time, none of this matters much. If you live with three browsers, two editors and a terminal, it adds up.

## Getting a real window switcher

A window switcher puts every window in one row of thumbnails, behind one shortcut. There are free and paid options. AltTab is a free open-source app built for exactly this.

**PrecisDesk** includes one, called the Switcher:

1. **Press Option-Tab** (you can change the shortcut in Settings). Every open window appears as a live preview, grouped by app.
2. **Keep holding Option and tap Tab** to move along, or use the arrow keys. Let go of Option to switch.
3. **Start typing** to filter by window title or app name when there are too many to scan.
4. **Close or minimize a window** from its tile without switching to it.
5. **Set up more than one shortcut.** You can have up to nine, each showing a different set of windows: everything, just this app, just this display, or only visible windows.

The first time, macOS asks for two permissions: **Screen Recording**, for the live previews, and **Accessibility**, to bring the chosen window to the front.

## While you're at it: snapping windows

Switching is half of it. The other half is putting windows where you want them. Since macOS Sequoia, the Mac can tile windows itself: drag a window to the edge of the screen for half, or to a corner for a quarter, and there are Fn-Control shortcuts for the halves. If you want thirds, sixths, saved layouts, or your windows put back after you unplug a monitor, PrecisDesk's [window snapping](/apps/precisdesk/window-snapping/) and [saved layouts](/apps/precisdesk/saved-layouts/) cover those.
