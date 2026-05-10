export interface ApiResponse<T> {
  data: T;
  total?: number;
  page?: number;
}

export interface ApiError {
  message: string;
  code: number;
}