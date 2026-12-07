// Author: @lamthang843-ai
// Module: Locket Caption Injector V3
(function () {
    var body = $response.body;
    var url = $request.url;
    
    // Ghi log để kiểm tra
    console.log("=== DEVBI SCRIPT BẮT ĐƯỢC URL: " + url);

    if (!body || typeof body !== "string") { $done({}); return; }
    var s = body.trim();
    if (!s || (s.charAt(0) !== "{" && s.charAt(0) !== "[")) { $done({}); return; }

    try {
        var obj = JSON.parse(s);
        var injected = false;

        function injectCaption(data) {
            if (!data || typeof data !== 'object' || injected) return;
            
            for (var key in data) {
                if (Array.isArray(data[key]) && data[key].length > 0) {
                    var firstItem = data[key][0];
                    
                    // Quét mù: Nếu thấy object có chữ (text, title, name, label)
                    if (firstItem && typeof firstItem === 'object') {
                        var hasText = firstItem.text || firstItem.title || firstItem.name || firstItem.label;
                        if (hasText) {
                            try {
                                var newItem = JSON.parse(JSON.stringify(firstItem));
                                if (newItem.id) newItem.id = "devbi_" + Math.floor(Math.random() * 99999);
                                if (newItem.text) newItem.text = "DevBi";
                                if (newItem.title) newItem.title = "DevBi";
                                if (newItem.name) newItem.name = "DevBi";
                                if (newItem.label) newItem.label = "DevBi";
                                
                                data[key].push(newItem);
                                injected = true;
                                console.log("=== ĐÃ CHÈN DEVBI VÀO KEY: " + key);
                                return;
                            } catch (err) { console.log("Lỗi chèn: " + err); }
                        }
                    }
                } else if (typeof data[key] === 'object') {
                    injectCaption(data[key]);
                }
            }
        }
        
        injectCaption(obj);
        $done({ body: JSON.stringify(obj) });
    } catch (e) {
        $done({});
    }
})();
