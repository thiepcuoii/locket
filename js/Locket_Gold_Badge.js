// Locket Gold Profile Badge
// Adds the Locket Gold badge field to the signed-in user's own profile update.
// This does not grant a Gold subscription or RevenueCat entitlement.

const url = ($request.url || "");
if (!/\/changeProfileInfo(?:\?|$)/.test(url)) {
  $done({});
} else {
  try {
    const payload = JSON.parse($request.body || "{}");
    if (!payload.data || typeof payload.data !== "object" || Array.isArray(payload.data)) {
      payload.data = {};
    }

    payload.data.badge = "locket_gold";

    $done({ body: JSON.stringify(payload) });
  } catch (error) {
    console.log("[Locket Gold Badge] Request left unchanged: " + error);
    $done({});
  }
}
