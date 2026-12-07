// Author: @lamthang843-ai
// Developer: DevBi-zero
// Version: 2.1.0 (Blind Injection)
(function () {
    var body = $response.body;
    if (!body || typeof body !== "string") { $done({}); return; }
    var s = body.trim();
    if (!s || (s.charAt(0) !== "{" && s.charAt(0) !== "[")) { $done({}); return; }

    try {
        var obj = JSON.parse(s);
        var url = $request.url;

        // ==========================================
        // 1. BẺ KHÓA GOLD (Chỉ chạy với RevenueCat)
        // ==========================================
        if (url.includes("revenuecat.com")) {
            const mapping = { 'Locket': ['Gold'] };
            var ua = $request.headers["User-Agent"] || $request.headers["user-agent"] || "";
            
            if (!obj.subscriber) obj.subscriber = {};
            if (!obj.subscriber.subscriptions) obj.subscriber.subscriptions = {};
            if (!obj.subscriber.entitlements) obj.subscriber.entitlements = {};

            var lamthang_sub = {
                is_sandbox: false, ownership_type: "PURCHASED", billing_issues_detected_at: null,
                period_type: "normal", expires_date: "2099-12-18T01:04:17Z", grace_period_expires_date: null,
                unsubscribe_detected_at: null, original_purchase_date: "2024-07-28T01:04:18Z",
                purchase_date: "2024-07-28T01:04:17Z", store: "app_store"
            };
            
            var lamthang_ent = {
                grace_period_expires_date: null, purchase_date: "2024-07-28T01:04:17Z",
                product_identifier: "com.lamthang843.premium.yearly", expires_date: "2099-12-18T01:04:17Z"
            };
            
            const match = Object.keys(mapping).find(e => ua.includes(e));
            if (match) {
                let [e, sub_id] = mapping[match];
                obj.subscriber.subscriptions[sub_id || "com.lamthang843.premium.yearly"] = lamthang_sub;
                obj.subscriber.entitlements[e] = lamthang_ent;
            }
        }

        // ==========================================
        // 2. CHÈN "DEVBI" (Quét mù toàn bộ API Locket)
        // ==========================================
        if (!url.includes("revenuecat.com")) {
            var injected = false;
            function blindInject(data) {
                if (!data || typeof data !== 'object' || injected) return;
                
                for (var key in data) {
                    if (Array.isArray(data[key]) && data[key].length > 0) {
                        var firstItem = data[key][0];
                        // Nhận diện mảng Caption: Object phải có thuộc tính 'text', 'title' hoặc 'name'
                        if (firstItem && typeof firstItem === 'object' && (firstItem.text || firstItem.title || firstItem.name)) {
                            try {
                                var newItem = JSON.parse(JSON.stringify(firstItem));
                                
                                // Tạo ID ngẫu nhiên để không trùng
                                if (newItem.id) newItem.id = "devbi_custom_" + Math.floor(Math.random() * 999999);
                                if (newItem._id) newItem._id = "devbi_custom_" + Math.floor(Math.random() * 999999);
                                
                                // Đổi text thành DevBi
                                if (newItem.text) newItem.text = "DevBi";
                                if (newItem.title) newItem.title = "DevBi";
                                if (newItem.name) newItem.name = "DevBi";
                                if (newItem.caption) newItem.caption = "DevBi";

                                data[key].push(newItem);
                                injected = true; // Đã chèn thành công thì dừng quét
                                return;
                            } catch (err) {}
                        }
                    } else if (typeof data[key] === 'object') {
                        blindInject(data[key]);
                    }
                }
            }
            blindInject(obj);
        }

        $done({ body: JSON.stringify(obj) });
    } catch (e) {
        $done({});
    }
})();
