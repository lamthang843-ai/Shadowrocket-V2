
// Author: @lamthang843-ai
// Developer: DevBi-zero
// Version: 2.0.0
// Module: HTTP Request

const headers = $request.headers || {};

console.log("[DevBi] Request started");
console.log("[DevBi] Method: " + $request.method);

$done({
    headers: headers
});
