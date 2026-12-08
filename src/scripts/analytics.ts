// Firebase Analytics (Google Analytics 4), production only.
// Loaded after the page is idle so it never competes with rendering (performance and SEO),
// skipped when the visitor sends Do Not Track, and with advertising features turned off.

const firebaseConfig = {
  apiKey: "AIzaSyD2WirN0rB9IXX4p2MKtaJAGhmxmqejVYg",
  authDomain: "portfolio-1325f.firebaseapp.com",
  projectId: "portfolio-1325f",
  storageBucket: "portfolio-1325f.firebasestorage.app",
  messagingSenderId: "726636252105",
  appId: "1:726636252105:web:5e8b4d6eaf037ccefe7618",
  measurementId: "G-4XXSWML8XV",
};
// Firebase web config is public by design: access is controlled by Firebase security rules,
// not by keeping these values secret.

async function startAnalytics(): Promise<void> {
  const [{ initializeApp }, { getAnalytics, isSupported, setConsent }] = await Promise.all([
    import("firebase/app"),
    import("firebase/analytics"),
  ]);
  if (!(await isSupported())) return;

  // Measure visits only: no ad storage, ad user data or ad personalization
  setConsent({
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  getAnalytics(initializeApp(firebaseConfig));
}

function whenIdle(callback: () => void): void {
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(callback, { timeout: 4000 });
  } else {
    setTimeout(callback, 2000);
  }
}

const doNotTrack = navigator.doNotTrack === "1" || (window as { doNotTrack?: string }).doNotTrack === "1";

if (import.meta.env.PROD && !doNotTrack) {
  const start = () =>
    whenIdle(() => {
      startAnalytics().catch((error) => console.warn("Analytics did not start.", error));
    });
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
}
