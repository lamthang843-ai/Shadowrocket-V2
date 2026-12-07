(function () {
    var body = $response.body;
    if (!body || typeof body !== "string") { $done({}); return; }
    
    // Thay thế trực tiếp chuỗi chữ, không cần quan tâm cấu trúc JSON
    var newBody = body
        .replace(/OOTD/g, "DevBi")
        .replace(/Quẩy thôi!/g, "DevBi")
        .replace(/Nhớ quá trời/g, "DevBi")
        .replace(/Mùa Nhân Mã/g, "DevBi");

    $done({ body: newBody });
})();
