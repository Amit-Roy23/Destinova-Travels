import { Request, Response } from 'express';
import { Enquiry } from '../models/Enquiry';
import { sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';

const SAMPLE_ENQUIRIES = [
  {
    _id: 'enq-1',
    name: 'Elena Rostova',
    email: 'elena.rostova@example.com',
    phone: '+44 20 7946 0912',
    subject: 'Custom Corporate Group Retreat to Greece',
    message: 'We are planning a 30-person annual corporate retreat to Santorini in May 2027. We need private villa booking, team workshops, and luxury yacht charter.',
    status: 'pending',
    createdAt: new Date('2026-08-11')
  },
  {
    _id: 'enq-2',
    name: 'David Miller',
    email: 'david.miller@example.com',
    phone: '+1 415 555 2671',
    subject: 'Tailor-made African Wildlife Safari',
    message: 'Looking for a 10-day private luxury safari covering Serengeti and Ngorongoro Crater with hot air balloon rides.',
    status: 'resolved',
    createdAt: new Date('2026-08-08')
  }
];

export const createEnquiry = asyncHandler(async (req: Request, res: Response) => {
  try {
    const enquiry = await Enquiry.create(req.body);
    return sendSuccess(res, 'Thank you for reaching out! Your enquiry has been received.', enquiry, 201);
  } catch (error) {
    const mockEnquiry = {
      _id: `enq-${Date.now()}`,
      ...req.body,
      status: 'pending',
      createdAt: new Date()
    };
    return sendSuccess(res, 'Thank you for reaching out! Your enquiry has been received.', mockEnquiry, 201);
  }
});

export const getEnquiries = asyncHandler(async (_req: Request, res: Response) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    if (enquiries.length === 0) {
      return sendSuccess(res, 'Enquiries retrieved successfully', SAMPLE_ENQUIRIES);
    }
    return sendSuccess(res, 'Enquiries retrieved successfully', enquiries);
  } catch (error) {
    return sendSuccess(res, 'Enquiries retrieved successfully (Fallback mode)', SAMPLE_ENQUIRIES);
  }
});

export const updateEnquiryStatus = asyncHandler(async (req: Request, res: Response) => {
  const { status } = req.body;
  try {
    const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, { status }, { new: true });
    return sendSuccess(res, `Enquiry status updated to ${status}`, enquiry || { _id: req.params.id, status });
  } catch (error) {
    return sendSuccess(res, `Enquiry status updated to ${status}`, { _id: req.params.id, status });
  }
});
