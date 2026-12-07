
// Author: @lamthang843-ai
// Developer: DevBi-zero
// Version: 2.0.0
// Module: HTTP Response Research

try {
    const body = $response.body;
    const data = JSON.parse(body);

    console.log("[DevBi] Response started");
    console.log("[DevBi] JSON valid");
    console.log("[DevBi] Response completed");

    $done({ body: body });

} catch (error) {
    console.log("[DevBi] Error: " + error.message);
    $done({});
}
