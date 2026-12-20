---
title: "How to screen record on a Mac with internal audio"
metaTitle: "How to Screen Record on Mac With Internal Audio (2026)"
metaDescription: "Record your Mac's screen with the sound it plays: the built-in way on macOS 27, and what to use on macOS 14 to 26 without installing an audio driver."
blurb: "You press Shift-Command-5, record a video, play it back, and there's no sound. Here's why, how to fix it on the newest macOS, and what to do if your Mac is on an older version."
topic: "Mac screen recording"
datePublished: "2026-12-20"
dateModified: "2026-12-20"
image:
  src: "/blog/screen-record-mac-internal-audio.webp"
  alt: "PrecisDesk recording a Mac screen with the System audio and Show cursor options ticked and the timer running"
  width: 1600
  height: 900
ogImage: "/og/screen-record-mac-internal-audio.jpg"
app: "precisdesk"
appNote: "Screen recording with system audio, a webcam inset and on-device captions, plus screenshots, annotation and window snapping, for macOS 14 or later. On the Mac App Store, or as a 7-day free trial from this site."
related: []
faq:
  - q: "Why does my Mac screen recording have no sound?"
    a: "On macOS 26 and earlier, Apple's Screenshot toolbar (Shift-Command-5) and QuickTime Player only record a microphone, and only if you pick one under Options. The sound your Mac plays, such as a video or a call, isn't recorded. On macOS 27 and later you can turn on Include System Audio in the same Options menu."
  - q: "Can I record internal audio on a Mac without BlackHole?"
    a: "Yes. On macOS 27 and later the built-in recorder can do it. On macOS 13 to 26, apps that use Apple's ScreenCaptureKit, such as PrecisDesk and OBS Studio, record system audio directly, with no virtual audio driver. They ask for the Screen Recording permission (called Screen & System Audio Recording on newer macOS)."
  - q: "Is BlackHole safe to use?"
    a: "BlackHole is a widely used open-source virtual audio driver. The drawbacks are practical: you install a system audio driver, set up a Multi-Output Device in Audio MIDI Setup so you can still hear, and remember to switch your output back afterwards. The volume keys don't work on a Multi-Output Device."
  - q: "Can I record my voice and the Mac's sound at the same time?"
    a: "With the built-in toolbar on macOS 27 or later, choose a microphone and turn on Include System Audio in Options. Not every third-party recorder can mix the two. PrecisDesk currently records either the microphone or the system audio in one recording, not both mixed together."
  - q: "Do I need to install anything on macOS 27?"
    a: "No. Press Shift-Command-5, choose Record Entire Screen or Record Selected Portion, open Options and turn on Include System Audio, then click Record."
---

You record a quick walkthrough, play it back, and the video is silent. The video you were demonstrating made noise, the call you recorded made noise, and none of it is in the file.

That's not a broken Mac. For years, Apple's own screen recorder simply didn't record the sound your Mac plays. That finally changed in macOS 27. If your Mac is on an older version, you need a workaround, and the good ones no longer involve installing an audio driver.

## First, check your macOS version

Choose Apple menu > About This Mac. The version decides which of the sections below applies to you:

- **macOS 27 or later:** the built-in recorder can do it. Skip to the next section.
- **macOS 13 to 26:** use an app that records system audio through Apple's ScreenCaptureKit, or install a virtual audio driver.
- **macOS 12 or earlier:** a virtual audio driver is the realistic option.

## macOS 27 and later: the built-in way

Apple added a system audio option to the Screenshot toolbar in macOS 27. [Apple's support article](https://support.apple.com/en-us/102618) covers it.

1. Press **Shift-Command-5** to open the Screenshot toolbar.
2. Choose **Record Entire Screen** or **Record Selected Portion**.
3. Click **Options** and turn on **Include System Audio**. If you also want your voice, choose your microphone in the same menu.
4. Click **Record**. Click the stop button in the menu bar when you're done.

That covers a lot of everyday recording. A dedicated app still earns its place if you want a webcam inset, captions, click highlights, on-screen keystrokes or a trim-and-export step afterwards.

## macOS 13 to 26: record internal audio without a driver

On these versions the Screenshot toolbar and QuickTime Player only record a microphone. The sound coming out of your Mac isn't available to them.

Apple did give apps a way to capture it, though. ScreenCaptureKit, available since macOS 13, lets a screen recorder take the system audio directly. No driver, no change to your sound settings, and your volume keys keep working. The app needs the Screen Recording permission, which macOS asks for the first time you record.

Here's how it works in **PrecisDesk** (macOS 14 or later):

1. Open PrecisDesk and go to **Capture**.
2. Under **Recording**, tick **System audio**.
3. Choose **Capture Area**, **Fullscreen** or **Window**, and start recording. A short countdown runs first.
4. Stop the recording. It opens in the editor, where you can trim it and save it as MP4.

There's no time limit on the recording and no watermark on the file.

One thing to know: PrecisDesk records **either** the microphone **or** the system audio in a recording, not both mixed together. If you tick both, it records the microphone. So it's the right tool for capturing a video's sound, a demo with app sounds, or a talk you're watching. For your own narration over system sound, record the narration separately for now, or use macOS 27's built-in recorder.

OBS Studio, which is free, can also capture desktop audio on recent macOS versions. It's very capable and correspondingly more involved to set up: scenes, sources and output settings before your first recording.

## The driver route: BlackHole and similar

Before ScreenCaptureKit, the standard trick was a virtual audio driver such as BlackHole. It shows up as an extra sound device. You send your Mac's output into it, and the recorder treats it like a microphone.

It works, but there's a fair amount of setup:

1. Install the driver.
2. In **Audio MIDI Setup**, create a **Multi-Output Device** that sends sound to both your speakers and BlackHole, so you can still hear what you're recording.
3. Set that device as your Mac's output before recording, and pick BlackHole as the microphone in your recorder.
4. Switch your output back afterwards. The volume keys don't work on a Multi-Output Device.

It's still the only option on very old macOS versions, and some audio people prefer the control it gives. If you just want a screen recording with sound, the driver-free options above are much less fiddly.

## Common problems

**The file has no sound at all.** Check that system audio was turned on before you started, and that something was actually playing. Some apps record a silent track when nothing makes a sound.

**The recording works but there's no system audio after a macOS update.** Open System Settings > Privacy & Security > Screen Recording (or Screen & System Audio Recording) and make sure your recorder is still allowed. Removing it and adding it again fixes a surprising number of cases.

**You hear echo or doubled sound.** That usually means the microphone is picking up your speakers as well. Use headphones, or record system audio only.

## Which one to use

- **macOS 27 or later, simple recording:** the built-in Shift-Command-5 with Include System Audio.
- **macOS 14 to 26:** a ScreenCaptureKit recorder such as PrecisDesk, with no driver to install.
- **Heavy production, streaming, many sources:** OBS Studio.
- **macOS 12 or earlier:** a virtual audio driver such as BlackHole.
