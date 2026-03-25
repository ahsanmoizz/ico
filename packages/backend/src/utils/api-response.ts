import type { Response } from 'express';

interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export function sendSuccess(res: Response, data: unknown, statusCode = 200, meta?: Record<string, unknown>) {
  const response: Record<string, unknown> = { success: true, data };
  if (meta) {
    response['meta'] = meta;
  }
  res.status(statusCode).json(response);
}

export function sendError(
  res: Response,
  message: string,
  statusCode = 500,
  code = 'INTERNAL_ERROR',
  details?: unknown
) {
  const error: Record<string, unknown> = { message, code };
  if (details) {
    error['details'] = details;
  }
  res.status(statusCode).json({ success: false, error });
}

export function sendPaginated(res: Response, data: unknown[], pagination: PaginationMeta) {
  res.json({
    success: true,
    data,
    meta: {
      page: pagination.page,
      limit: pagination.limit,
      total: pagination.total,
      totalPages: pagination.totalPages,
    },
  });
}
