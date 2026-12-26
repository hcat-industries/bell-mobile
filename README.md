# Bell Mobile

Mobile shell for Bell (Android and iOS). It wraps the web app from the `bell` repo with Capacitor, so the same UI becomes an Android app (`.apk` / `.aab`) and an iOS app (`.ipa`).

Status: scaffold with Capacitor config. Platform folders are made on the build machine.

## Requirements

- Node.js 22 or newer
- A built Bell web app: run `npm run build` in the `bell` repo first
- Android: Android Studio with the Android SDK (makes the `.apk`)
- iOS: a Mac with Xcode and CocoaPods (makes the `.ipa`). This cannot run on Windows.

## Setup

```bash
npm install
npm run add:android   # makes the android/ folder
npm run add:ios       # macOS only: makes the ios/ folder
```

## Build the Android app (.apk)

```bash
npm run sync
npm run open:android
```

In Android Studio: Build > Build Bundle(s) / APK(s) > Build APK(s).
The debug APK lands in `android/app/build/outputs/apk/debug/app-debug.apk`.

Command line alternative:

```bash
cd android && ./gradlew assembleDebug
```

## Build the iOS app (.ipa)

```bash
npm run sync
npm run open:ios
```

In Xcode: pick a signing team, then Product > Archive > Distribute App.
An `.ipa` needs an Apple Developer account and a Mac.

## Notes

- The web app is loaded from `../bell/dist` (see `capacitor.config.ts`). Run `npm run build` in `bell` after each UI change, then `npm run sync`.
- App id is `com.hatcat.bell`. Change it in `capacitor.config.ts` and in the platform project if you need another id.
- `.apk` and `.ipa` files are build output. Do not commit them to git.

## License

MIT
