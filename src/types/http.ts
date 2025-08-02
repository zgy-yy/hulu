/**
 * 通用接口响应类型（基础版）
 */
export interface HttpResponse<T> {
    code: string;         // 响应码
    args: any;            // 请求参数或附加信息
    description: string;  // 响应描述
    success: boolean;     // 是否成功
    data: T;              // 响应数据
}

/**
 * 通用接口响应类型（分页版）
 */
export interface HttpResponse<T> {
    args: any;            // 请求参数或附加信息
    code: string;         // 响应码
    currentPage: number;  // 当前页码
    data: T;              // 响应数据
    description: string;  // 响应描述
    fetchAll: boolean;    // 是否拉取全部
    hasNextPage: number;  // 是否有下一页
    pageSize: number;     // 每页数量
    success: boolean;     // 是否成功
    totalCount: number;   // 总条数
    totalPage: number;    // 总页数
}