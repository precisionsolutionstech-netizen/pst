---
title: "How to download your Fitbit data with Google Takeout"
metaTitle: "How to Download Your Fitbit Data (Google Takeout Guide)"
metaDescription: "Export years of Fitbit steps, sleep and heart rate with Google Takeout: the exact steps, how long it takes, what’s in the zip, and what you can do with it."
blurb: "Your steps since the day you clipped on your first tracker are still there. They’re in a zip file you haven’t asked for yet."
topic: "Fitness data"
datePublished: "2026-12-13"
dateModified: "2026-12-13"
image:
  src: "/blog/fitbit-takeout-hero.webp"
  alt: "Drawing of a zip file labelled takeout.zip, an arrow to a phone showing step badges earned on August 3, 2019, and a fitness watch"
  width: 1600
  height: 900
ogImage: "/og/download-fitbit-data-google-takeout.jpg"
app: "badger"
appNote: "Reads your Takeout zip and Health Connect on your Android phone and gives back 52 badges, daily goals, streaks and a monthly sleep animal, on the days you earned them. Free during early access. Not affiliated with Fitbit or Google."
related: []
faq:
  - q: "How long does a Fitbit export from Google Takeout take?"
    a: "Google says it can take hours or days, depending on how much data you have. You get an email with download links when it’s ready."
  - q: "Can I export only my Fitbit data?"
    a: "Yes. On takeout.google.com, click Deselect all, then tick only Fitbit. Everything else in your Google account stays out of the export."
  - q: "Can I open the Fitbit export on my phone?"
    a: "You can download the zip on your phone and look inside it with a file manager, but the files are thousands of JSON and CSV files meant for computers. An app that reads the export, or a spreadsheet on a computer, is easier."
  - q: "Is my Fitbit data still there after the move to Google Health?"
    a: "Your recorded steps and sleep were kept. What was removed in the Google Health app were features built on top of them, such as badges and the sleep animal."
---

When the Fitbit app became the Google Health app in 2026, a lot of what sat on top of your data went away: badges, the sleep animal, daily goals. Your data didn't. Every step since your first tracker is still in your Google account, and you can download all of it.

The tool for that is **Google Takeout**, Google's export page for everything in your account. Here's how to use it for Fitbit, and what to do with the file it gives you.

## Why you'd want the export

**A backup.** Years of steps, sleep and heart rate are worth keeping in a file you control, whatever happens to apps.

**Your history for other apps.** Many apps on Android read fitness data through **Health Connect**. The catch: when you switch on sharing from the Google Health app, it writes to Health Connect from that day forward. Your earlier years aren't there.

<figure>
<img src="/blog/fitbit-takeout-history.svg" width="1200" height="520" loading="lazy" alt="A timeline from your first tracker to today: everything before the day you switch on sharing is only in the Fitbit export from Google Takeout; from that day on it is in Health Connect">
<figcaption>Health Connect only knows what's been written to it since sharing was switched on.</figcaption>
</figure>

So for anything that looks back, like records, streaks or lifetime totals, the export is the only full copy of your history you can get your hands on.

## Step by step

You can do this on a phone or a computer. A computer is more comfortable, but the phone saves moving the file later.

1. **Go to [takeout.google.com](https://takeout.google.com)** and sign in with the Google account your Fitbit is linked to.
2. **Click "Deselect all"** at the top of the list. Otherwise you'll export your entire Google account, including every email and photo.
3. **Scroll down and tick "Fitbit".** If you used Google Fit too, tick that as well.
4. **Click "Next step".**
5. **Choose the delivery.** "Send download link via email", **Export once**, file type **.zip**. For size, the default is fine. Big exports are split into several zip parts.
6. **Click "Create export".**

Then wait. Google sends an email when the export is ready, which can be minutes for a new account and much longer for years of data. Don't sit by the inbox. Download the files when the email arrives, because the links don't last forever.

## What's in the zip

Open it and there's a **Takeout** folder with a **Fitbit** folder inside. In there, your data is split by type and by date: steps, distance, floors, heart rate, sleep, exercise, and much more, as hundreds or thousands of JSON and CSV files. Older Fitbit accounts often have a folder called **Global Export Data**.

A few things to know:

- **It's personal.** It can include heart rate, sleep, weight and, if you recorded routes, where you walked. Store it like you'd store a medical record, not in a shared folder.
- **The formats aren't documented much.** Units and column names vary between export generations. That's fine for a backup, harder if you want to read it yourself.
- **Keep every part.** If the export came in several zips, you need all of them for the complete history.

## What you can do with it

**Keep it.** Put the zip somewhere backed up. That alone is worth the ten minutes.

**Open it in a spreadsheet.** The CSV files open in Excel, Numbers or Google Sheets. Good for a chart of your steps by year, if you enjoy that sort of thing.

**Get your badges back.** That's what we built [Badger](/apps/badger/) for, on Android. It reads your Takeout zip right on the phone, along with Health Connect for everything since you switched sharing on, and works out every badge, streak and record as if it had been there all along:

- **52 badges**: daily steps from 5K to 100K, daily floors, lifetime distance and climbing, streaks and sleep, each one on the day you actually earned it.
- **Daily goals** for steps, sleep, floors, active minutes and distance, each with a streak.
- **A sleep animal** for every month back to your first night.
- **Records**: best day, week and month, longest streak, lifetime totals.

<figure class="phones">
<img src="/apps/badger/reveal-480.webp" width="480" height="1066" loading="lazy" alt="Badger after its first read: “35 badges, back where they belong”, found in 2,100 days of steps since December 2020">
<img src="/apps/badger/badges-480.webp" width="480" height="1066" loading="lazy" alt="Badger on Android: 35 of 52 badges earned, with daily step badges from 5K to 40K and how many times each was won">
<figcaption>Left, the first read going back years. Right, every badge and how often you've earned it.</figcaption>
</figure>

To import, download the zip parts to the phone, open Badger and choose them all at once (or choose the unzipped folder). It also reads older Fitbit account exports, fitbit.com spreadsheets and Google Fit exports. If a file can't be used, it tells you which one and why.

Badger has no internet permission, so nothing leaves the phone. It's free during early access, and if you install it now you keep every feature for good. Badger is an independent app, not affiliated with, endorsed by or sponsored by Fitbit or Google. Its badges and sleep animals are its own designs. It isn't on iPhone, because Health Connect only exists on Android.

## While you're at it: turn on sharing

To keep your history growing from today, switch on sharing from the Google Health app to Health Connect: in Google Health, go to **Connections**, then **Partner apps**, tap **Sync your favorite health apps** and **Set up**, and switch on steps, distance, floors, exercise and sleep.

Between the export for the past and Health Connect for the future, every step is accounted for.
