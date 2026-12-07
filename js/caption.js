// Author: @lamthang843-ai
// Module: Locket Caption Text Replace
(function () {
    var body = $response.body;
    if (!body) { $done({}); return; }

    
    var newBody = body
        .replace(/OOTD/g, "DevBi")
        .replace(/Quẩy thôi!/g, "DevBi")
        .replace(/Nhớ quá trời/g, "DevBi")
        .replace(/Mùa Nhân Mã/g, "DevBi");

    $done({ body: newBody });
})();
