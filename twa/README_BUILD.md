# United Disabled Matrimony - TWA build & test

Quick steps to build and test locally

1) Requirements
   - Java 11+ (Android Gradle Plugin compatible JDK)
   - Android Studio (Arctic Fox or later recommended)
   - Android SDK and platform for targetSdk 33

2) Open project
   - Open the `android/` directory in Android Studio.

3) Debug build & run
   - Build -> Make Project
   - Run on an emulator or device. By default the app is signed with the debug key.

4) Asset Links (domain verification)
   - To allow the app to launch your site as a TWA (and for links to open directly in app), host the final `assetlinks.json` at:
     https://uniteddisabledmatrimony.com/.well-known/assetlinks.json
   - Replace the placeholder fingerprint in `twa/assetlinks.json.sample` with the SHA256 fingerprint of the signing certificate you will use for release. For testing you can temporarily use the debug key fingerprint, but for Play Store publishing use your release key fingerprint.

5) Build release bundle
   - Create or use your release keystore and set `signingConfigs` in `android/app/build.gradle` (see comments in file).
   - Run `./gradlew bundleRelease` to produce an AAB for Play Store.

6) Play Billing (future)
   - When you are ready to add in-app purchases or subscriptions, add Play Billing Library and implement purchase flow. I will help integrate that in a follow-up commit when you request it.


If you want me to update the applicationId, launcher name, or to add your icons now, tell me and I will update the branch.
