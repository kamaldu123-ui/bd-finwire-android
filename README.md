# BD FinWire — Bangladesh Financial News Android App

An auto-searching, auto-updating Android app dedicated strictly to Bangladesh financial, banking, DSE/BSEC capital market, macro/forex, NBR tax, and RMG/trade news.

## Key Features
- **Zero API Key Needed**: Uses Capacitor Native HTTP (`CapacitorHttp`) to scan live Google News search engine feeds for Bangladesh financial desks with no CORS errors.
- **Auto-Updating**: Refreshes automatically on a timer (2m / 5m / 15m / 30m) AND whenever you reopen or resume the app on your phone.
- **Offline Caching**: Saves the latest headlines locally so the app opens instantly even on slow data.
- **Watchlist Alerts, Bookmarks & Dark Terminal Mode**.

## Build APK Automatically with GitHub Actions
1. Upload all files in this folder (including `.github/workflows/build-apk.yml`) to a GitHub repository.
2. Open the **Actions** tab on GitHub.
3. Wait ~3–4 minutes for **Build BD FinWire Android APK** to show a green checkmark.
4. Click the completed run, scroll to **Artifacts**, and download **BD-FinWire-Android-APK**.
5. Unzip and install `BD-FinWire-Android.apk` on your Android phone.
