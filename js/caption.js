// Author: @lamthang843-ai
// Module: Locket Caption Injector V2
(function () {
    var body = $response.body;
    if (!body || typeof body !== "string") { $done({}); return; }
    var s = body.trim();
    if (!s || (s.charAt(0) !== "{" && s.charAt(0) !== "[")) { $done({}); return; }

    try {
        var obj = JSON.parse(s);
        var injected = false;

        function injectCaption(data) {
            if (!data || typeof data !== 'object' || injected) return;
            
            for (var key in data) {
                if (Array.isArray(data[key])) {
                    for (var i = 0; i < data[key].length; i++) {
                        var itemStr = JSON.stringify(data[key][i]);
                        
                        // Tìm chính xác object chứa chữ OOTD hoặc Quẩy thôi
                        if (itemStr.includes("OOTD") || itemStr.includes("Quẩy thôi!")) {
                            try {
                                var newItem = JSON.parse(itemStr);
                                // Đổi toàn bộ chữ trong object thành DevBi
                                for (var k in newItem) {
                                    if (typeof newItem[k] === 'string' && (newItem[k].includes("OOTD") || newItem[k].includes("Quẩy thôi!"))) {
                                        newItem[k] = "DevBi";
                                    }
                                    // Đổi ID để không trùng
                                    if (k.toLowerCase().includes("id")) {
                                        newItem[k] = "devbi_custom_" + Math.floor(Math.random() * 99999);
                                    }
                                }
                                data[key].push(newItem);
                                injected = true;
                                return;
                            } catch (err) {}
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
