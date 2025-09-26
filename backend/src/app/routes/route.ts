import { Request, Response, Router } from 'express';

import { sendResponse } from '@/util/helpers/sendResponse.helper';

const router = Router();

router.get('/health', (_req: Request, res: Response) => {
  sendResponse(res, 200, true, 'Application is running healthy');
});
router.use((_req, res) => sendResponse(res, 404, false, 'Route not found'));
export { router as globalRoutes };
