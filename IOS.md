# Longshot 3D on iPhone (iOS app build)

This branch wraps the browser game in a native iOS app with [Capacitor](https://capacitorjs.com). The game code is the same as the live GitHub Pages version; the app adds:

- **Haptics** through the iPhone's Taptic Engine on shots and hits (`js/native.js` routes the game's existing vibration calls).
- **Native saves**: progress is mirrored into iOS storage (Capacitor Preferences) and restored if the web view's storage is ever cleared.
- **No leaderboard** in the app (it depends on the Claude page's shared database). Achievements and everything else stay.
- No service worker in the app, since every file ships inside it.
- App icon (1024 px), dark launch screen, hidden status bar, iPhone only, export-compliance flag set (no encryption).

Nothing here changes the live browser game until this branch is merged.

## What you need on your Mac

- **Xcode** (free, Mac App Store). Open it once to finish installing components.
- **Node.js 22 or newer** (`node -v` to check; get the LTS from nodejs.org if missing).
- Git (comes with Xcode's command line tools).

## Run it on your iPhone (free, no developer account needed)

```sh
git clone https://github.com/bfrish-glitch/longshot.git
cd longshot
git checkout ios-app
npm install
npm run sync     # copies the game into the iOS project
npm run open     # opens Xcode
```

In Xcode:

1. Select the **App** target, then **Signing & Capabilities**.
2. Under **Team**, add your Apple Account and pick your **Personal Team**. If the bundle ID `com.bfrish.longshot` is taken, change it to something unique.
3. Plug in your iPhone (turn on Developer Mode on the phone when asked: Settings > Privacy & Security > Developer Mode).
4. Pick your iPhone at the top and press **Run** (the play button).

A free personal team build expires after 7 days; just run it again from Xcode.

## After any change to the game

```sh
npm run sync
```

then press Run in Xcode again.

## Shipping to the App Store (after enrolling, $99/year)

1. In Xcode, switch **Team** to your paid developer team.
2. Bump the version under the App target's **General** tab if needed.
3. **Product > Archive**, then **Distribute App > App Store Connect > Upload**.
4. Test the upload through TestFlight, then finish the listing in App Store Connect and submit for review.

The full plan (costs, review rules, listing checklist) is in the "Longshot 3D on the App Store" doc.
