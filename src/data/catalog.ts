/**
 * Every app a visitor can install today, in one place: the home page, the apps hub, the
 * footer, the support hub and the app boxes in articles all read this list.
 *
 * Mac facts (price, links, requirements) come from apps.json so they are only written once.
 * Phone facts were checked against the App Store and Google Play on 2026-12-02 (prices against
 * App Store Connect: TrailSift unlock $12.99, Twinkeep for iPhone unlock $9.99).
 * Tinglet checked against the App Store on 2026-12-27 (1.5): free to download with one unlock, iOS 18+.
 */
import macApps from './apps.json';

export type Platform = 'Mac' | 'iPhone' | 'Android';

export interface StoreLink {
  kind: 'mac-app-store' | 'app-store' | 'google-play' | 'gumroad' | 'trial';
  url: string;
}

export interface CatalogApp {
  id: string;
  name: string;
  href: string;
  icon: string;
  /** What it does, in a few plain words. */
  does: string;
  /** One or two sentences for cards. */
  summary: string;
  platforms: Platform[];
  requires: string;
  price: string;
  stores: StoreLink[];
  shot: { src: string; srcset: string; alt: string; width: number; height: number; kind: 'mac' | 'phone' };
  support: string;
  privacy: { label: string; href: string }[];
}

const mac = (slug: string) => {
  const a = macApps.find((x) => x.slug === slug);
  if (!a) throw new Error(`No Mac app ${slug}`);
  return a as typeof a & { appStoreUrl?: string; purchaseUrl?: string; trialDownloadUrl?: string; icon: string; os: string };
};

const macStores = (slug: string): StoreLink[] => {
  const a = mac(slug);
  return [
    a.appStoreUrl && { kind: 'mac-app-store', url: a.appStoreUrl },
    a.trialDownloadUrl && { kind: 'trial', url: a.trialDownloadUrl },
    a.purchaseUrl && { kind: 'gumroad', url: a.purchaseUrl },
  ].filter(Boolean) as StoreLink[];
};

const macShot = (slug: string, alt: string) => ({
  src: `/home/${slug}-1280.webp`,
  srcset: `/home/${slug}-640.webp 640w, /home/${slug}-1280.webp 1280w`,
  alt,
  width: 1280,
  height: 800,
  kind: 'mac' as const,
});

export const FLIPSIDE_APP_STORE = 'https://apps.apple.com/us/app/flipside-back-camera-selfies/id6824331658';
export const FLIPSIDE_PLAY = 'https://play.google.com/store/apps/details?id=app.flipside.android';
export const TRAILSIFT_PLAY = 'https://play.google.com/store/apps/details?id=app.trailsift.android';
/** Tinglet 1.5 is on Google Play (live 2026-12-27, checked on the public listing). When false, the "Android soon" marks and notes show. */
export const TINGLET_ANDROID_HAS_1_5: boolean = true;
export const TINGLET_PLAY = 'https://play.google.com/store/apps/details?id=app.clickwork.android';
export const BADGER_PLAY = 'https://play.google.com/store/apps/details?id=app.badger.android';
export const TRAILSIFT_APP_STORE = 'https://apps.apple.com/us/app/trailsift/id6822570363';
export const TWINKEEP_IOS_APP_STORE = 'https://apps.apple.com/us/app/twinkeep-duplicate-cleaner/id6821700924';
export const TINGLET_APP_STORE = 'https://apps.apple.com/us/app/id6847908779';

export const catalog: CatalogApp[] = [
  {
    id: 'twinkeep',
    name: 'Twinkeep',
    href: '/apps/twinkeep/',
    icon: mac('twinkeep').icon,
    does: 'Duplicate file and photo finder',
    summary:
      'Finds the same photo, video or file saved five times, keeps one, and moves the rest to Quarantine, where you can get them back.',
    platforms: ['Mac'],
    requires: `${mac('twinkeep').os}, Apple Silicon or Intel`,
    price: 'Free on the Mac App Store · $9.99 Unlock',
    stores: macStores('twinkeep'),
    shot: macShot('twinkeep', 'Twinkeep on a Mac comparing two copies of the same photo side by side, with their sizes and dates listed underneath'),
    support: '/support/#twinkeep',
    privacy: [{ label: 'Privacy', href: '/legal/privacy/' }],
  },
  {
    id: 'precisdesk',
    name: 'PrecisDesk',
    href: '/apps/precisdesk/',
    icon: mac('precisdesk').icon,
    does: 'Screenshots, screen recording and window manager',
    summary:
      'Take the screenshot, record the walkthrough with your webcam in the corner, and put every window back after you unplug the monitor.',
    platforms: ['Mac'],
    requires: `${mac('precisdesk').os}, Apple Silicon or Intel`,
    price: 'Free on the Mac App Store · $9.99 Unlock',
    stores: macStores('precisdesk'),
    shot: macShot('precisdesk', 'PrecisDesk on a Mac editing a screen recording, with a round webcam picture placed in the corner'),
    support: '/apps/precisdesk/support/',
    privacy: [{ label: 'Privacy', href: '/legal/privacy/precisdesk/' }],
  },
  {
    id: 'assay',
    name: 'Assay',
    href: '/apps/assay/',
    icon: mac('assay').icon,
    does: 'HEIC to JPG, image resizer and file converter',
    summary:
      'Converts HEIC to JPG, makes photos smaller, opens winmail.dat and strips the location out of pictures, all for free. Then it checks its own work.',
    platforms: ['Mac'],
    requires: `${mac('assay').os}, Apple Silicon or Intel`,
    price: 'Free · optional $19.99 unlock',
    stores: macStores('assay'),
    shot: macShot('assay', 'Assay on a Mac converting a HEIC picture to JPG, with the report of what the conversion changed'),
    support: '/apps/assay/support/',
    privacy: [{ label: 'Privacy', href: '/legal/privacy/assay/' }],
  },
  {
    id: 'flipside',
    name: 'Flipside',
    href: '/apps/flipside/',
    icon: '/apps/flipside/icon-256.png',
    does: 'Self-timer camera for photoshoots and back-camera selfies',
    summary:
      'Prop the phone up and it takes a photo every few seconds, calls out a pose after each one, and talks you into frame using the good camera on the back.',
    platforms: ['iPhone', 'Android'],
    requires: 'iPhone with iOS 18+, or Android 10+',
    price: 'Free · optional tips',
    stores: [
      { kind: 'app-store', url: FLIPSIDE_APP_STORE },
      { kind: 'google-play', url: FLIPSIDE_PLAY },
    ],
    shot: {
      src: '/apps/flipside/photoshoot-480.webp',
      srcset: '/apps/flipside/photoshoot-480.webp 480w, /apps/flipside/photoshoot-960.webp 960w',
      alt: 'Flipside during a photoshoot: photo 2 of 10, with the next pose on screen, “Hands in pockets”',
      width: 480,
      height: 1043,
      kind: 'phone',
    },
    support: '/ios-apps/flipside/support/',
    privacy: [
      { label: 'Privacy (iPhone)', href: '/legal/privacy/flipside-ios/' },
      { label: 'Privacy (Android)', href: '/legal/privacy/flipside-android/' },
    ],
  },
  {
    id: 'trailsift',
    name: 'TrailSift',
    href: '/apps/trailsift/',
    icon: '/apps/trailsift/icon-256.png',
    does: 'Trail camera viewer that sorts SD cards',
    summary:
      'Plug the SD card into your iPhone, iPad or Android phone. It sets the empty frames aside, names the animals and shows when they move, with no signal needed.',
    platforms: ['iPhone', 'Android'],
    requires: 'iPhone or iPad with iOS 17+, or Android 10+, and an SD card reader',
    price: 'First card free · $12.99 once',
    stores: [
      { kind: 'app-store', url: TRAILSIFT_APP_STORE },
      { kind: 'google-play', url: TRAILSIFT_PLAY },
    ],
    shot: {
      src: '/apps/trailsift/review-480.webp',
      srcset: '/apps/trailsift/review-480.webp 480w, /apps/trailsift/review-960.webp 960w',
      alt: 'TrailSift on Android after scanning a sample card: 9 of 32 frames were empty, with deer, moose, hog, bear, coyote and fox found',
      width: 480,
      height: 853,
      kind: 'phone',
    },
    support: '/ios-apps/trailsift/support/',
    privacy: [
      { label: 'Privacy (iPhone)', href: '/legal/privacy/trailsift-ios/' },
      { label: 'Privacy (Android)', href: '/legal/privacy/trailsift-android/' },
    ],
  },
  {
    id: 'twinkeep-iphone',
    name: 'Twinkeep for iPhone',
    href: '/apps/twinkeep-iphone/',
    icon: '/ios-apps/twinkeep/icon-256.png',
    does: 'Duplicate photo cleaner for iPhone and iPad',
    summary:
      'Finds duplicate and lookalike photos, keeps the sharpest shot and shrinks big videos, on the phone itself. Free to scan, one payment to clean.',
    platforms: ['iPhone'],
    requires: 'iPhone or iPad with iOS 17+',
    price: 'Free to scan · $9.99 once',
    stores: [{ kind: 'app-store', url: TWINKEEP_IOS_APP_STORE }],
    shot: {
      src: '/ios-apps/twinkeep/03-group.jpg',
      srcset: '/ios-apps/twinkeep/03-group.jpg 506w',
      alt: 'Twinkeep on iPhone: a group of lookalike photos with the sharpest marked Keep and the shaky one marked Remove',
      width: 506,
      height: 1100,
      kind: 'phone',
    },
    support: '/ios-apps/twinkeep/support/',
    privacy: [{ label: 'Privacy', href: '/legal/privacy/twinkeep-ios/' }],
  },
  {
    id: 'tinglet',
    name: 'Tinglet',
    href: '/apps/tinglet/',
    icon: '/apps/tinglet/icon-256.png',
    does: 'Satisfying tactile toys for iPhone and Android',
    summary:
      TINGLET_ANDROID_HAS_1_5
        ? 'Bubble wrap, a drag race, a rotary phone, a music box and a safe to crack by feel. More than 40 little toys that click, sound and move under your thumb.'
        : 'Bubble wrap, a stapler, a frosty windshield and a safe to crack by feel. More than 40 little toys on iPhone, with a drag race and a rotary phone; the same update is coming to Android.',
    platforms: ['iPhone', 'Android'],
    requires: 'iPhone with iOS 18+, or Android 12+',
    price: 'iPhone: free, one unlock for every toy · Android: $1.99 once',
    stores: [
      { kind: 'app-store', url: TINGLET_APP_STORE },
      { kind: 'google-play', url: TINGLET_PLAY },
    ],
    shot: {
      src: '/apps/tinglet/bubbles-480.webp',
      srcset: '/apps/tinglet/bubbles-480.webp 480w, /apps/tinglet/bubbles-960.webp 960w',
      alt: 'Tinglet on iPhone: a sheet of bubble wrap with three bubbles popped',
      width: 480,
      height: 1043,
      kind: 'phone',
    },
    support: '/ios-apps/tinglet/support/',
    privacy: [
      { label: 'Privacy (iPhone)', href: '/legal/privacy/tinglet-ios/' },
      { label: 'Privacy (Android)', href: '/legal/privacy/tinglet-android/' },
    ],
  },
  {
    id: 'badger',
    name: 'Badger',
    href: '/apps/badger/',
    icon: '/apps/badger/icon-256.png',
    does: 'Fitbit badges, goals, streaks and sleep animal for Android',
    summary:
      'Your Fitbit badges, daily goals, streaks and sleep animal, back, from years of Health Connect data and your Fitbit export.',
    platforms: ['Android'],
    requires: 'Android 10+ with Health Connect',
    price: 'Free during early access',
    stores: [{ kind: 'google-play', url: BADGER_PLAY }],
    shot: {
      src: '/apps/badger/badges-480.webp',
      srcset: '/apps/badger/badges-480.webp 480w, /apps/badger/badges-960.webp 960w',
      alt: 'Badger on Android: 35 of 52 badges earned, with daily step badges from 5K to 40K and how many times each was won',
      width: 480,
      height: 1067,
      kind: 'phone',
    },
    support: '/apps/badger/#faq',
    privacy: [{ label: 'Privacy', href: '/legal/privacy/badger-android/' }],
  },
];

export const appById = (id: string) => {
  const a = catalog.find((x) => x.id === id);
  if (!a) throw new Error(`No app ${id}`);
  return a;
};

export const macCatalog = catalog.filter((a) => a.platforms.includes('Mac'));
export const iphoneCatalog = catalog.filter((a) => a.platforms.includes('iPhone'));
export const androidCatalog = catalog.filter((a) => a.platforms.includes('Android'));

/** Built, not in a store yet. Listed on the apps hub only, never on the home page or menu. */
export const inTheWorks = [
  {
    name: 'Pileup: Wake the Mountain for iPhone',
    href: '/apps/pileup/',
    icon: '/apps/pileup/icon-256.png',
    summary: 'A climbing game: turn to stone, then climb on yourself. Coming soon, with clips to watch now; free to play.',
  },
  {
    name: 'Passport Photo Coach for iPhone',
    href: '/apps/passport-photo-coach/',
    icon: '/ios-apps/passport-photo-coach/icon-256.png',
    summary: 'Coached passport, visa and ID photos, sized to the official rules.',
  },
  {
    name: 'GameTock for iPhone and iPad',
    href: '/apps/gametock/',
    icon: '/apps/gametock/icon-256.png',
    summary: 'One game clock for chess, Go, Scrabble, board games and sports. With Apple for review; first 10 games free, then $1.99 once.',
  },
  {
    name: 'Mahj Sidekick for iPhone',
    href: '/apps/mahj-sidekick/',
    icon: '/apps/mahj-sidekick/icon-256.png',
    summary: 'Help at a real American mah jongg table: closest hands, the Charleston, lessons and scoring. With Apple for review; free to download, optional $4.99 unlock.',
  },
];
