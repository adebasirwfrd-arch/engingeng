# Android releases

- `ExamCoach-debug.apk` — Capacitor WebView app that loads the Vercel production URL.

## Install on phone

1. Deploy the web app to Vercel and note the HTTPS URL.
2. Current production URL baked into the APK: `https://engingeng-edh5.vercel.app`.
   If that changes, rebuild:

```bash
export JAVA_HOME="$(brew --prefix openjdk@21)/libexec/openjdk.jdk/Contents/Home"
export CAPACITOR_SERVER_URL="https://engingeng-edh5.vercel.app"
pnpm apk:build
```

3. Copy `ExamCoach-debug.apk` to your Android phone.
4. Settings → allow install from unknown sources for your file manager.
5. Open the APK and install.

Mic permission is required for Speaking / Meeting Conversation.
