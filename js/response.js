
// Author: @lamthang843-ai
// Developer: DevBi-zero
// Version: 2.0.0
// Module: HTTP Response Research

(function () {
    var body = $response.body;
    if (!body || typeof body !== "string") { $done({}); return; }
    var s = body.trim();
    if (!s || (s.charAt(0) !== "{" && s.charAt(0) !== "[")) { $done({}); return; }

    try {
        var obj = JSON.parse(s);
        if (obj.subscriber) {
            if (obj.subscriber.entitlements) {
                for (var key in obj.subscriber.entitlements) {
                    obj.subscriber.entitlements[key].expires_date = "2099-12-31T23:59:59Z";
                    obj.subscriber.entitlements[key].purchase_date = "2024-01-01T00:00:00Z";
                }
            }
            if (obj.subscriber.subscriptions) {
                for (var sub in obj.subscriber.subscriptions) {
                    obj.subscriber.subscriptions[sub].expires_date = "2099-12-31T23:59:59Z";
                    obj.subscriber.subscriptions[sub].purchase_date = "2024-01-01T00:00:00Z";
                }
            }
        }
        $done({ body: JSON.stringify(obj) });
    } catch (e) {
        $done({});
    }
})();
