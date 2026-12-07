// Author: @lamthang843-ai
// Module: Locket Caption Injector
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
                if (Array.isArray(data[key]) && data[key].length > 0) {
                    var firstItem = data[key][0];
                    // Nhận diện mảng Caption (có chứa text hoặc title)
                    if (firstItem && typeof firstItem === 'object' && (firstItem.text || firstItem.title)) {
                        try {
                            var newItem = JSON.parse(JSON.stringify(firstItem));
                            if (newItem.id) newItem.id = "devbi_custom_" + Math.floor(Math.random() * 99999);
                            if (newItem.text) newItem.text = "DevBi";
                            if (newItem.title) newItem.title = "DevBi";
                            data[key].push(newItem);
                            injected = true;
                            return;
                        } catch (err) {}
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
