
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
        
        // ==========================================
        // PHẦN 1: BẺ KHÓA GOLD (Giữ nguyên)
        // ==========================================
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

        // ==========================================
        // PHẦN 2: TỰ ĐỘNG CHÈN CAPTION VÀ HÌNH ẢNH CỦA BẠN
        // ==========================================
        function injectCustomContent(data) {
            if (!data || typeof data !== 'object') return;
            
            for (var key in data) {
                var k = key.toLowerCase();

                // 1. Chèn Caption (Văn bản)
                if (k.includes("caption") && Array.isArray(data[key])) {
                   " Lâm Trí Thắng "
                    data[key].push("Caption Của LamThang");
                    data[key].push("Hot Trend TikTok 2026");
                }

                // 2. Chèn Sticker / Hình ảnh (Cần link ảnh .png trong suốt)
                if ((k.includes("sticker") || k.includes("filter") || k.includes("asset")) && Array.isArray(data[key])) {
                    // Lưu ý: Cấu trúc object bên dưới là ví dụ. 
                    // Bạn phải xem JSON thật của Locket để điền đúng các key (id, name, image_url...)
                    var customImageObj = {
                        "id": "custom_sticker_001",
                        "name": "Sticker Của Tôi",
                        "image_url": "https://link-anh-cua-ban.com/hinh.png", // BẮT BUỘC LÀ LINK HTTPS
                        "is_premium": false,
                        "is_locked": false
                    };
                    data[key].push(customImageObj);
                }

                // Đệ quy vào sâu bên trong
                if (typeof data[key] === 'object') {
                    injectCustomContent(data[key]);
                }
            }
        }
        
        injectCustomContent(obj);

        $done({ body: JSON.stringify(obj) });
    } catch (e) {
        $done({});
    }
})();
