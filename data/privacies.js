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
