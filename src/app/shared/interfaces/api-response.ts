export interface ApiResponse {
    status: number;
    statusText: string
    time: number;
    data: any;
    headers?: any;
    error?: boolean;
}
