// Author: @lamthang843-ai
// Module: Locket Caption Override
(function () {
    var body = $response.body;
    if (!body || typeof body !== "string") { $done({}); return; }
    var s = body.trim();
    if (!s || (s.charAt(0) !== "{" && s.charAt(0) !== "[")) { $done({}); return; }

    try {
        var obj = JSON.parse(s);
        var modified = false;

        function overrideCaptions(data) {
            if (!data || typeof data !== 'object') return;
            
            for (var key in data) {
                if (Array.isArray(data[key]) && data[key].length > 0) {
                    var firstItem = data[key][0];
                    
                    // Tìm mảng chứa các nút Decorative
                    if (firstItem && typeof firstItem === 'object') {
                        var hasText = firstItem.text || firstItem.title || firstItem.label;
                        if (hasText) {
                            // Quét qua toàn bộ các nút trong mảng và đổi chữ
                            for (var i = 0; i < data[key].length; i++) {
                                if (data[key][i].text) data[key][i].text = "DevBi " + (i + 1);
                                if (data[key][i].title) data[key][i].title = "DevBi " + (i + 1);
                                if (data[key][i].label) data[key][i].label = "DevBi " + (i + 1);
                                modified = true;
                            }
                        }
                    }
                } else if (typeof data[key] === 'object') {
                    overrideCaptions(data[key]);
                }
            }
        }
        
        overrideCaptions(obj);
        $done({ body: JSON.stringify(obj) });
    } catch (e) {
        $done({});
    }
})();
