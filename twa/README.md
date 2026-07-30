# TWA: United Disabled Matrimony

This branch contains a Trusted Web Activity (TWA) starter for https://uniteddisabledmatrimony.com/.

What is here
- twa-manifest.json — Bubblewrap config used to generate the TWA
- README.md — instructions to build, test, and publish (assetlinks guidance included)
- android/ — a minimal Android Studio project scaffold configured for TWA (replace signing keys for release)
- assetlinks.json.sample — sample Digital Asset Links JSON to host at https://uniteddisabledmatrimony.com/.well-known/assetlinks.json

Notes
- This is a working starting point. For the most robust result, open `android/` in Android Studio and run a debug build.
- Replace the placeholder launcher icon in `android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml` and `android/app/src/main/res/mipmap-*/ic_launcher.png` with your high-res assets.
- For final Play Store publishing, create/replace the release keystore and update the SHA256 fingerprint in the assetlinks file.


---
