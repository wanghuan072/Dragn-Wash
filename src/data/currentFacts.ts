export const contentReview = {
  checkedAt: "2026-10-08",
  gameUpdateCheckedAt: "2026-12-25",
  localizationCheckedAt: "2026-12-25",
} as const;

export const characterNameStatus = {
  alexander: "The December 3 hotfix names Alexander in the dialogue expression fix.",
  ryan: "The November 5 maintenance notes name Ryan in the roll-over animation update.",
  conrad: "Used directly in the official Kobold Hotfix notes.",
} as const;

export const gameStatus = {
  endings: 3,
  estimatedMinutesPerEnding: 90,
  steamDeck: "Verified",
  workshop: "The developer has prioritized Steam Workshop support. The latest announcements give no launch date or instructions for subscribing to mods.",
  nativeVr: "Not listed as a base-game feature. A separate third-party VR project exists.",
  gallery: "No released scene gallery or chapter-select feature was found in the official information checked on October 8, 2026.",
} as const;

export const localizationStatus = {
  version: "1.6.0",
  languageCount: 18,
  releasedAt: "2026-09-26",
  reviewedAt: contentReview.localizationCheckedAt,
  frameworkVersion: "1.6.0",
  quality: {
    supervised: ["Japanese", "Simplified Chinese"],
    nativeReviewed: ["Korean", "Turkish"],
    converted: ["Traditional Chinese"],
    communityExtras: ["Esperanto", "Toki Pona"],
  },
  windows: "Supported through Install.exe or the documented manual installation.",
  linux: "Supported through install-steamdeck.sh for Steam Deck and native Linux.",
  macos: "Experimental repository script; it uses an unreleased Doorstop build and Rosetta and is not included in the release ZIP.",
  updates: "The launcher and the in-game Mods screen can check for and install later releases after v1.6.0 is installed.",
} as const;
