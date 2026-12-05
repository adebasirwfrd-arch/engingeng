import type { CapacitorConfig } from "@capacitor/cli";

/**
 * Android APK loads the deployed HTTPS site (Vercel), not the Next.js build folder.
 * Override at sync time: CAPACITOR_SERVER_URL=https://your-app.vercel.app pnpm apk:sync
 */
const serverUrl =
  process.env.CAPACITOR_SERVER_URL ||
  process.env.NEXT_PUBLIC_APP_URL ||
  "https://engingeng-edh5.vercel.app";

const config: CapacitorConfig = {
  appId: "com.examcoach.app",
  appName: "ExamCoach",
  webDir: "capacitor-www",
  server: {
    url: `${serverUrl.replace(/\/$/, "")}/dashboard`,
    cleartext: false,
    allowNavigation: [
      "engingeng-edh5.vercel.app",
      "*.vercel.app",
    ],
  },
  android: {
    allowMixedContent: false,
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      backgroundColor: "#00AA13",
    },
  },
};

export default config;
