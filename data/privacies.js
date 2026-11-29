export const privacyGames = [
  {
    slug: "nerde-bulussak",
    name: "Nerde Buluşsak",
    updated: "29 November 2026",
    summary:
      "Names and chosen places are kept in a private log to see which areas are used. No account, no ads, and the log is not sold.",
    paragraphs: [
      "Nerde Buluşsak does not require an account and does not show ads.",
      "You enter up to five starting places in Istanbul and, if you want, a name for each person. The app sends those names, the places you pick, and their coordinates to our server at nerde-bulussak.vercel.app. We use them to calculate travel times and a meeting point.",
      "We also keep a private log of those names, places, and coordinates. The log stays in our database and is used only to see which parts of the city are used. We do not sell it, we do not use it for advertising, and we do not show it to other people.",
      "To estimate driving time with live traffic, our server sends the start and end coordinates of a driving leg to TomTom. If TomTom is unavailable, it sends the same coordinates to Google. Your name is not included in those requests.",
      "The server may keep your IP address in memory for a short time so one device cannot send too many requests. That memory is not a lasting record.",
      "When you tap Open in Maps, your phone opens Apple Maps or Google Maps with the start and the meeting point. Those apps handle that under their own policies.",
      "The app does not read your GPS, contacts, photos, or microphone. The coordinates are the places you choose from the list.",
    ],
  },
  {
    slug: "sebat",
    name: "Sebat",
    updated: "29 November 2026",
    summary:
      "No account, no ads, no payments. Tokens, history, and settings stay on your phone. Google Group emails are never shared.",
    paragraphs: [
      "Sebat does not require an account, does not show ads, and has no purchases or payments. Tokens are a counter inside the app. They have no money value and cannot be bought or sold.",
      "Sebat helps developers meet Google Play's closed-test rule. You try other developers' apps, keep them installed for 14 days, and earn tokens to add your own app.",
      "In this version, your tokens, token history, the apps you tried or added, your feedback notes, and your settings (language, theme, vibration, alerts) stay on your device. They are not sent to ARU SOFT.",
      "For each app on your test list, Sebat asks Android whether that one app is installed, whether Google Play installed it, and when it was first installed. This is how Sebat sees that you kept the app for 14 days. Sebat looks up only the apps on your list. It does not collect or store a list of your installed apps, and it does not read your location, contacts, photos, or microphone.",
      "When you tap a link to the Google Group, a Play opt-in page, or a Google Play page, your phone opens that page in a browser view. Google handles it under its own policy.",
      "If you join our shared Google Group, ARU SOFT can see the email address of the Google account you joined with. Other members cannot see it. We keep these email addresses only to run the Group. We never sell them, give them to anyone, publish them, or use them for ads.",
      "A later version will add an online service so testers can find each other's apps. Before it starts, the app name and Google Play link you add will be stored with Google Firebase and shown to other Sebat users, and Firebase Analytics may count screens and button taps. We will update this page and the app before any of that is turned on.",
      "If paid plans are added later, Google Play will process the payment and we will update this page first.",
      "Sebat is for developers and testers. It is not directed at children under 13.",
      "To remove everything Sebat keeps on your device, clear the app's data or uninstall it. To leave the Google Group, use Google Groups. To ask about data we hold about you, or to have it deleted, email us.",
    ],
  },
  {
    slug: "hue-hunt",
    name: "Hue Hunt",
    summary: "Optional scoreboard nickname and level. Settings stay on the phone.",
    paragraphs: [
      "Hue Hunt does not require an account.",
      "If you choose to submit a top score, the app sends a nickname and the level you reached to the Hue Hunt scoreboard at arusoft.vercel.app. That data is stored so other players can see the top five. You can finish a game without submitting.",
      "Language, sound, vibration, and color-blind settings stay on your device. They are not sent to ARU SOFT.",
      "Hue Hunt does not ask for your location, contacts, photos, microphone, or identity, and it does not show ads.",
    ],
  },
  {
    slug: "hue-match",
    name: "HueMind",
    summary: "Settings stay on the phone. The phone app shows Google AdMob ads.",
    paragraphs: [
      "HueMind does not require an account and does not upload your mixes, scores, or settings.",
      "Reveal time, show values, random start, color-blind mode, and language stay on your device.",
      "On phones, HueMind shows advertisements through Google AdMob: a banner on the home screen and a full-screen ad after a match. Google may process an advertising identifier under its own policy. The mixing and result screens do not show ads. The web preview does not load ads.",
      "Ads are requested as child-directed and non-personalized, with content limited to a G rating. They are not based on the player's activity.",
      "HueMind does not ask for your location, contacts, photos, microphone, or identity.",
    ],
  },
  {
    slug: "reaction-duel",
    name: "Reaction Rivals",
    summary: "Match setup and best time stay on the phone. The phone app shows Google AdMob ads.",
    paragraphs: [
      "Reaction Rivals does not require an account and does not upload match results.",
      "Language, color-blind mode, motion setting, match setup, match count, and your best reaction time stay on your device.",
      "On phones, Reaction Rivals shows advertisements through Google AdMob: a banner on the home screen and a full-screen ad after a match. Google may process an advertising identifier under its own policy. The web preview does not load ads.",
      "Ads are requested as child-directed and non-personalized, with content limited to a G rating. They are not based on the player's activity.",
      "Reaction Rivals does not ask for your location, contacts, photos, microphone, or identity.",
    ],
  },
];

export function privacyGame(slug) {
  return privacyGames.find((game) => game.slug === slug) ?? null;
}
