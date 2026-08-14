import { Request, Response } from 'express';
import { sendSuccess, sendError } from '../utils/apiResponse';

export const uploadImage = (req: Request, res: Response) => {
  if (!req.file) {
    return sendError(res, 'Please upload an image file', 400);
  }

  const fileUrl = `/uploads/${req.file.filename}`;
  return sendSuccess(
    res,
    'Image uploaded successfully',
    {
      url: fileUrl,
      filename: req.file.filename,
      size: req.file.size,
      mimetype: req.file.mimetype,
    },
    201
  );
};
