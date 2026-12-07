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
        var url = $request.url;

        // ==========================================
        // PHẦN 1: BẺ KHÓA GOLD (Chỉ dành cho RevenueCat)
        // ==========================================
        if (url.includes("revenuecat.com")) {
            const mapping = { 'Locket': ['Gold'] };
            var ua = $request.headers["User-Agent"] || $request.headers["user-agent"] || "";
            
            if (!obj.subscriber) obj.subscriber = {};
            if (!obj.subscriber.subscriptions) obj.subscriber.subscriptions = {};
            if (!obj.subscriber.entitlements) obj.subscriber.entitlements = {};

            obj.Attention = "Chúc mừng bạn! Vui lòng không bán hoặc chia sẻ cho người khác!";
            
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
        }

        // ==========================================
        // PHẦN 2: CHÈN CHỮ "DEVBI" (Chỉ dành cho Locket Camera)
        // ==========================================
        if (url.includes("locketcamera.com")) {
            var injected = false;
            function injectCaption(data) {
                if (!data || typeof data !== 'object' || injected) return;
                
                for (var key in data) {
                    if (Array.isArray(data[key])) {
                        for (var i = 0; i < data[key].length; i++) {
                            var itemStr = JSON.stringify(data[key][i]);
                            // Tìm nút "OOTD" hoặc "Quẩy thôi!" để nhân bản
                            if (itemStr.includes("OOTD") || itemStr.includes("Quẩy thôi!") || itemStr.includes("Nhớ quá trời")) {
                                try {
                                    var newItem = JSON.parse(itemStr);
                                    // Đổi ID để không bị trùng
                                    if (newItem.id) newItem.id = "devbi_custom_" + Math.floor(Math.random() * 9999);
                                    if (newItem._id) newItem._id = "devbi_custom_" + Math.floor(Math.random() * 9999);
                                    
                                    // Thay thế chữ cũ thành "DevBi"
                                    var newItemStr = JSON.stringify(newItem)
                                        .replace(/OOTD/g, "DevBi")
                                        .replace(/Quẩy thôi!/g, "DevBi")
                                        .replace(/Nhớ quá trời/g, "DevBi");
                                        
                                    data[key].push(JSON.parse(newItemStr));
                                    injected = true;
                                    return;
                                } catch(e) {}
                            }
                        }
                    } else if (typeof data[key] === 'object') {
                        injectCaption(data[key]);
                    }
                }
            }
            injectCaption(obj);
        }

        $done({ body: JSON.stringify(obj) });
    } catch (e) {
        $done({});
    }
})();
