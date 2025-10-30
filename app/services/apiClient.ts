export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export interface ApiClientOptions { baseUrl: string; getAuthToken?: () => string | undefined }

export class ApiClient {
  private baseUrl: string;
  private getAuthToken?: () => string | undefined;
  constructor(opts: ApiClientOptions) { this.baseUrl = opts.baseUrl; this.getAuthToken = opts.getAuthToken }
  async request<T>(path: string, method: HttpMethod = 'GET', body?: unknown): Promise<T> {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    const token = this.getAuthToken?.();
    if (token) headers['Authorization'] = Bearer ;
    const res = await fetch(${this.baseUrl}, { method, headers, body: body ? JSON.stringify(body) : undefined });
    if (!res.ok) throw new ApiError(await res.text(), res.status);
    return (await res.json()) as T;
  }
}
