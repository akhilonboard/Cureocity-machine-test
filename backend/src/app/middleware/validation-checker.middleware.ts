import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
export function validationChecker(req: Request, res: Response, next: NextFunction) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: formatErrors(errors.array() as ErrorItem[]),
    });
    return;
  }
  next();
}

type ErrorItem = {
  type: string;
  msg: string;
  path: string;
  location: string;
  value?: string; // optional because it may be undefined
};

type FormattedErrors = Record<string, { value: string; msg: string[] }>;

const formatErrors = (errors: ErrorItem[]): FormattedErrors => {
  return errors.reduce<FormattedErrors>((acc, { path, value, msg }) => {
    acc[path] ??= { value: value ?? '', msg: [] };
    acc[path].msg.push(msg);
    return acc;
  }, {});
};
