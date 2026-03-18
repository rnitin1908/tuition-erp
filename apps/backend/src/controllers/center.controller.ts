import { Request, Response } from 'express';
import { Center } from '../models';

export const getAllCenters = async (req: Request, res: Response) => {
  try {
    const { search = '' } = req.query;
    const query: any = {};
    if (search) {
      query.centerName = { $regex: search, $options: 'i' };
    }

    const centers = await Center.find(query).sort({ createdAt: -1 });
    res.json({ success: true, data: centers });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const getCenterById = async (req: Request, res: Response) => {
  try {
    const center = await Center.findById(req.params.id);
    if (!center) {
      return res.status(404).json({ success: false, message: 'Center not found' });
    }
    res.json({ success: true, data: center });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const createCenter = async (req: Request, res: Response) => {
  try {
    // Basic validation could be improved
    const center = await Center.create({
      ...req.body,
      // Assuming ownerId is the logged in user or passed in body for now.
      // In a real app, you might grab this from req.user
      ownerId: (req as any).user?.userId,
    });
    res.status(201).json({ success: true, data: center });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Failed to create center', error });
  }
};

export const updateCenter = async (req: Request, res: Response) => {
  try {
    const center = await Center.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!center) {
      return res.status(404).json({ success: false, message: 'Center not found' });
    }
    res.json({ success: true, data: center });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Failed to update center', error });
  }
};

export const deleteCenter = async (req: Request, res: Response) => {
  try {
    const center = await Center.findByIdAndDelete(req.params.id);
    if (!center) {
      return res.status(404).json({ success: false, message: 'Center not found' });
    }
    res.json({ success: true, message: 'Center deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete center', error });
  }
};
