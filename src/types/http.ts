
export interface HttpResponse<T> {
    code: string;
    args:any;
    description: string;
    success: boolean;
    data: T;
}   
