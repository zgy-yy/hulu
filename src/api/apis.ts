import { deCode, enCode, randomString } from "@/util";
import { post } from "./ajax";
import { type HttpResponse } from "@/types/http";
import type { ModuleInfo, Plate } from "@/types";

function api_post<T>(url: string, data: { [x: string]: any }): Promise<HttpResponse<T>> {
    let key = randomString(16);
    const dataStr = JSON.stringify(data);
    const enData = enCode(key, dataStr);
    return post(url, {
        key: enData.key,
        data: enData.data,
    }).then(response => {
        const data = response.data;
        const de = deCode(key, data);
        return JSON.parse(de);
    }).catch(error => {
        console.error("Error during POST request:", error);
        throw error;
    });
}


//顶部面板
export async function getPlate() {
    const data = { "data": null, "uid": 10000 }
    let res = await api_post<Plate[]>('api/web/video/plate/queryPlate', data);
    return res.data
}

export async function getModule(plateId:number,params: {
    fetchAll: boolean;
    pageSize: number;
    currentPage: number;
}) {
    const data = { "uid": 10000, data:plateId,...params }
    let res = await api_post<ModuleInfo[]>('api/web/video/plate/queryModule ', data);
    return res.data
}