// sendResponse.helper.ts
import { Response } from 'express';

export interface ISendResponse<T = any> {
  res: Response;
  code: number;
  message: string;
  data?: T;
  error?: any;
}
export function sendResponse(
  res: Response,
  code: number,
  success: boolean,
  message: string,
  data?: object,
  error?: object,
): void {
  res.status(code).json({
    path: res.req.path,
    timestamp: new Date(),
    statusCode: code,
    success,
    message,
    data,
    error,
  });
}
