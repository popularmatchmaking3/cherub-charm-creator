/**
 * UDM browser-push client.
 * Registers the app service worker and stores this device's subscription only
 * after a logged-in user has granted notifications.
 */

const PUSH_WORKER_URL = "https://push.uniteddisabledmatrimony.com";
const VAPID_PUBLIC_KEY =
  "BGWMQLtPUO-Dph-BK25sFHN2mvhh8-5dSeO0WGwSr-yVtv4l1g162-nwNPoW8bAh2gDXp53IHzfYC-CjZtWqFp8";

function base64UrlToUint8Array(value: string) {
  const padded = `${value}${"=".repeat((4 - (value.length % 4)) % 4)}`;
  const base64 = padded.replace(/-/g, "+").replace(/_/g, "/");
  const binary = window.atob(base64);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

export async function ensurePushSubscription(accessToken: string) {
  if (
    typeof window === "undefined" ||
    !("serviceWorker" in navigator) ||
    !("PushManager" in window) ||
    Notification.permission !== "granted"
  )
    return;

  try {
    const registration = await navigator.serviceWorker.register("/udm-push-sw.js", { scope: "/" });
    const ready = await navigator.serviceWorker.ready;
    const subscription =
      (await ready.pushManager.getSubscription()) ??
      (await ready.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: base64UrlToUint8Array(VAPID_PUBLIC_KEY),
      }));

    const response = await fetch(`${PUSH_WORKER_URL}/api/push/subscribe`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(subscription.toJSON()),
    });
    if (!response.ok) throw new Error(`Push subscription was not saved (${response.status})`);
  } catch (error) {
    // Push may be unavailable in a browser/WebView. Realtime in-app alerts
    // continue to work, and a future login can safely try registration again.
    console.info("Browser push registration unavailable", error);
  }
}
