import CryptoJS from "crypto-js"
import JSEncrypt from "jsencrypt"


export function enCode(key: string, data: string): { data: string, key: string | false } {
    if (!key || !data)
        return {
            data: "",
            key: false
        };
    try {
        let e = CryptoJS.enc.Utf8.parse(i(key))
        var n = CryptoJS.enc.Utf8.parse(data);
        //编码data
        const enData = CryptoJS.AES.encrypt(n, e, {
            "iv": e,
            "mode": CryptoJS.mode.CBC,
            "padding": CryptoJS.pad.Pkcs7
        }).toString()

        const publicKey = "MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCaKmdqOeXhxqrBJ153pXtkwvjO6f0scH045Ou0MLjbQzDtZigQ3PLXiXzrCYppZkzVbDMGTEIGwBy00vKCt1SN6LObssQnmdz1R1UJ3aoC/V+8h09TZo2NJpig2VWOrGb5oRyfMniD0hlgcShCX1str1UiY3axvPzMJGFr9rh14QIDAQAB";
        const encrypt = new JSEncrypt();
        encrypt.setPublicKey(publicKey);
        const encKey = encrypt.encrypt(key);

        return {
            data: enData,
            key: encKey
        }


    } catch (e) {
        console.error("Encryption failed:", e);
    }
    return {
        data: "",
        key: false
    };

}

export function deCode(key: string, data: string): string {
    if (!key || !data)
        return "";
    try {
        let e = CryptoJS.enc.Utf8.parse(i(key))
        return CryptoJS.AES.decrypt(data, e, {
            "iv": e,
            "mode": CryptoJS.mode.CBC,
            "padding": CryptoJS.pad.Pkcs7
        }).toString(CryptoJS.enc.Utf8).toString()
    } catch (e) {
        console.error("Decryption failed:", e);
    }
    return "";
}

function i(e: string) {
    if ("string" != typeof e)
        return "876Abc$#%dsaw>[2";
    if (e.length > 16)
        return e.substr(0, 16);
    if (e.length < 16) {
        for (var t = Math.ceil(16 / e.length), n = "", a = 0; a < t; ++a)
            n += e;
        return n.substr(0, 16)
    }
    return e
}



export function randomString(n: number): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < n; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}






export function deImage(imgBuffer: ArrayBuffer): Promise<string> {
    return new Promise(function (t) {
        var n = new Uint8Array(imgBuffer)
            , a = function (e) {
                for (var t = -1, n = 0, a = 0; n < e.byteLength;) {
                    -1 === t && (t = e[n++]);
                    var o = 5e3;
                    -1 === t && (t = e[n++],
                        --o);
                    for (var i = 0; i < o && n + i < e.byteLength; ++i)
                        e[a + i] = e[n + i] ^ t;
                    n += i,
                        a += i
                }
                return a
            }(n);
        t(function (e) {
            for (var t = "", n = e.byteLength, a = 0; a < n; a++)
                t += String.fromCharCode(e[a]);
            return window.btoa(t)
        }(n = n.slice(0, a)))
    }
    ).then(function (e) {
        return "data:image/png;base64," + e;
    });
}