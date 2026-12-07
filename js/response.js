
// Author: @lamthang843-ai
// Developer: DevBi-zero
// Version: 2.0.0
// Module: HTTP Response Research

(function () {
    var h = $request.headers || {};
    delete h["If-None-Match"];
    delete h["If-Modified-Since"];
    delete h["X-RevenueCat-ETag"];
    delete h["Accept-Encoding"];
    $done({ headers: h });
})();
