
// Author: @lamthang843-ai
// Developer: DevBi-zero
// Version: 2.0.0
// Module: HTTP Request
/**************************************
 * > deleteHeader by lamthang843-ai
 **************************************/
(function () {
    const version = 'V1.0.2';
    function setHeaderValue(e, a, d) {
        var r = a.toLowerCase();
        r in e ? e[r] = d : e[a] = d;
    }
    var modifiedHeaders = $request.headers;
    setHeaderValue(modifiedHeaders, "X-RevenueCat-ETag", "");
    $done({ headers: modifiedHeaders });
})();
