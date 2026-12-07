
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
        const mapping = {
            'Locket': ['Gold']
        };
        var ua = $request.headers["User-Agent"] || $request.headers["user-agent"] || "";
        var obj = JSON.parse(s);
        
        if (!obj.subscriber) obj.subscriber = {};
        if (!obj.subscriber.subscriptions) obj.subscriber.subscriptions = {};
        if (!obj.subscriber.entitlements) obj.subscriber.entitlements = {};

        obj.Attention = "Chúc mừng bạn! Vui lòng không bán hoặc chia sẻ cho người khác!";
        
        // Đã đổi tên biến thành lamthang_sub
        var lamthang_sub = {
            is_sandbox: false, ownership_type: "PURCHASED", billing_issues_detected_at: null,
            period_type: "normal", expires_date: "2099-12-18T01:04:17Z", grace_period_expires_date: null,
            unsubscribe_detected_at: null, original_purchase_date: "2024-07-28T01:04:18Z",
            purchase_date: "2024-07-28T01:04:17Z", store: "app_store"
        };
        
        // Đã đổi tên biến thành lamthang_ent
        var lamthang_ent = {
            grace_period_expires_date: null, purchase_date: "2024-07-28T01:04:17Z",
            product_identifier: "com.lamthang843.premium.yearly", expires_date: "2099-12-18T01:04:17Z"
        };
        
        const match = Object.keys(mapping).find(e => ua.includes(e));
        
        if (match) {
            let [e, sub_id] = mapping[match];
            if (sub_id) {
                lamthang_ent.product_identifier = sub_id;
                obj.subscriber.subscriptions[sub_id] = lamthang_sub;
            } else {
                obj.subscriber.subscriptions["com.lamthang843.premium.yearly"] = lamthang_sub;
            }
            obj.subscriber.entitlements[e] = lamthang_ent;
        } else {
            obj.subscriber.subscriptions["com.lamthang843.premium.yearly"] = lamthang_sub;
            obj.subscriber.entitlements.pro = lamthang_ent;
        }
        
        $done({ body: JSON.stringify(obj) });
    } catch (e) {
        $done({});
    }
})();
