
(function () {
    var body = $response.body;
    if (!body || typeof body !== "string") { $done({}); return; }
    var s = body.trim();
    if (!s || (s.charAt(0) !== "{" && s.charAt(0) !== "[")) { $done({}); return; }

    try {
        var obj = JSON.parse(s);
        
        // 1. GIỮ NGUYÊN LOGIC BẺ KHÓA GOLD
        const mapping = { 'Locket': ['Gold'] };
        var ua = $request.headers["User-Agent"] || $request.headers["user-agent"] || "";
        
        if (!obj.subscriber) obj.subscriber = {};
        if (!obj.subscriber.subscriptions) obj.subscriber.subscriptions = {};
        if (!obj.subscriber.entitlements) obj.subscriber.entitlements = {};

        obj.Attention = "Bypass By nhatanh Dev";
        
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
        
        if (ua.includes('Locket')) {
            obj.subscriber.subscriptions["com.lamthang843.premium.yearly"] = lamthang_sub;
            obj.subscriber.entitlements["Gold"] = lamthang_ent;
        }

        // 2. TỰ ĐỘNG NHÂN BẢN VÀ CHÈN CHỮ "DEVBI"
        var injected = false;
        function injectDevBi(data) {
            if (!data || typeof data !== 'object' || injected) return;
            
            for (var key in data) {
                // Tìm mảng chứa danh sách Caption/Decorative
                if (Array.isArray(data[key]) && data[key].length > 0) {
                    var firstItem = data[key][0];
                    
                    // Kiểm tra xem object có chứa thuộc tính text/title (đặc trưng của Caption)
                    if (firstItem && (firstItem.text || firstItem.title)) {
                        try {
                            // Nhân bản object đầu tiên (VD: "Quẩy thôi!" hoặc "OOTD")
                            var newItem = JSON.parse(JSON.stringify(firstItem));
                            
                            // Đổi ID để không trùng lặp
                            if (newItem.id) newItem.id = "devbi_custom_001";
                            
                            // Đổi nội dung chữ
                            if (newItem.text) newItem.text = "DevBi";
                            if (newItem.title) newItem.title = "DevBi";
                            if (newItem.name) newItem.name = "DevBi";
                            
                            // Thêm vào mảng
                            data[key].push(newItem);
                            injected = true; // Đã chèn thành công thì dừng
                            return;
                        } catch (err) {}
                    }
                }
                
                // Đệ quy sâu vào bên trong
                if (typeof data[key] === 'object' && data[key] !== null) {
                    injectDevBi(data[key]);
                }
            }
        }
        
        injectDevBi(obj);

        $done({ body: JSON.stringify(obj) });
    } catch (e) {
        $done({});
    }
})();
