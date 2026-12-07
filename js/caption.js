
/*************************************************
 * Author: @lamthang843-ai
 * Module: DevBi - Locket Caption Adder
 * Version: 2.0.0
 *************************************************/

(function () {
    "use strict";

    var CONFIG = {
        debug: true,

        captions: [
            {
                id: "devbi_topic_1",
                text: "Chủ đề 1"
            },
            {
                id: "devbi_topic_2",
                text: "Chủ đề 2"
            }
        ],

        templates: [
            "OOTD",
            "Quẩy thôi!",
            "Nhớ quá trờiii"
        ]
    };

    function log(message) {
        if (CONFIG.debug) {
            console.log("[DevBi Caption] " + message);
        }
    }

    function clone(data) {
        return JSON.parse(JSON.stringify(data));
    }

    function normalize(value) {
        return typeof value === "string"
            ? value.trim().toLowerCase()
            : "";
    }

    function getText(item) {
        return item && (item.text || item.title || "");
    }

    function isTemplate(item) {
        if (!item || typeof item !== "object") {
            return false;
        }

        return CONFIG.templates.some(function (name) {
            return normalize(name) === normalize(getText(item));
        });
    }

    function exists(array, caption) {
        return array.some(function (item) {
            return item && (
                item.id === caption.id ||
                normalize(getText(item)) === normalize(caption.text)
            );
        });
    }

    function createCaption(template, caption) {
        var item = clone(template);

        if (typeof item.id === "number") {
            throw new Error("Template sử dụng ID dạng số");
        }

        item.id = caption.id;

        if (typeof item.text === "string") {
            item.text = caption.text;
        }

        if (typeof item.title === "string") {
            item.title = caption.text;
        }

        return item;
    }

    function findCaptionArray(data, path) {
        if (!data || typeof data !== "object") {
            return null;
        }

        if (Array.isArray(data)) {
            var template = data.find(isTemplate);

            if (template) {
                return {
                    array: data,
                    template: template,
                    path: path
                };
            }
        }

        var keys = Object.keys(data);

        for (var i = 0; i < keys.length; i++) {
            var key = keys[i];

            var result = findCaptionArray(
                data[key],
                path + "." + key
            );

            if (result) {
                return result;
            }
        }

        return null;
    }

    try {
        var body = $response.body;

        if (typeof body !== "string" || !body.trim()) {
            log("Response không có dữ liệu hợp lệ");
            return $done({});
        }

        var data = JSON.parse(body);

        log("Đã đọc JSON thành công");

        var target = findCaptionArray(data, "$");

        if (!target) {
            log("Không tìm thấy nhóm Caption phù hợp");
            return $done({});
        }

        log("Tìm thấy Caption tại: " + target.path);

        var added = 0;

        CONFIG.captions.forEach(function (caption) {
            if (exists(target.array, caption)) {
                log("Đã tồn tại: " + caption.text);
                return;
            }

            var item = createCaption(
                target.template,
                caption
            );

            target.array.push(item);

            added++;

            log("Đã thêm: " + caption.text);
        });

        if (added === 0) {
            log("Không cần thay đổi dữ liệu");
            return $done({});
        }

        log("Hoàn tất - Đã thêm " + added + " Caption");

        return $done({
            body: JSON.stringify(data)
        });

    } catch (error) {
        log("ERROR: " + error.message);
        return $done({});
    }

})();
