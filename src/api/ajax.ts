import { deImage } from "@/util";
import axios from "axios";

const instance = axios.create({
    baseURL: '/host',
    timeout: 10000,   // 请求超时时间
    headers: {
        'Accept-Language': 'zh-CN',
        'Content-Type': 'application/json',
        'x-auth-token': 'TH:10000:5f2779f3affe188960d8af57c1163bc7',
        'x-client-identity': 'APP/4;2apyiq;com.hlw.moviee;3.5.33;3.5.6 SYS/IOS;Safari_WebKit_16.6;MacIntel FM/iPhone;iPhone SDI/a7d5706aa017876b25a926219281d85e NE/4G;1 LANG/zh-cn'
    },
});

instance.interceptors.request.use(config => {
    // 在发送请求之前做些什么
    // 可以在这里直接修改 config.headers
    // 例如: config.headers['Custom-Header'] = 'value';
    config.headers['x-client-timestamp'] = Date.now().toString();
    return config;
}, error => {

    return Promise.reject(error);
});


export function get(url: string, params?: any) {
    return instance.get(url, { params })
        .then(response => response.data)
        .catch(error => {
            console.error("GET request failed:", error);
            throw error;
        });
}

export function post(url: string, data?: any) {
    return instance.post(url, data)
        .then(response => response.data)
        .catch(error => {
            console.error("POST request failed:", error);
            throw error;
        });
}


export function fetchImg(url: string): Promise<string> {
    return fetch("/img"+url, {
        method: "GET",
    }).then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const arrayBufferPromise = response.arrayBuffer();
        return arrayBufferPromise.then(buffer => deImage(buffer));
    }).catch(error => {
        console.error("Fetch image failed:", error);
        throw error;
    });
}