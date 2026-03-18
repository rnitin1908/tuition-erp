import { Request, Response } from 'express';
import { Batch } from '../models';

export const getAllBatches = async (req: Request, res: Response) => {
  try {
    const { search = '' } = req.query;
    const query: any = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { subject: { $regex: search, $options: 'i' } },
      ];
    }

    const batches = await Batch.find(query).populate('teacherId', 'name').sort({ createdAt: -1 });
    res.json({ success: true, data: batches });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const getBatchById = async (req: Request, res: Response) => {
  try {
    const batch = await Batch.findById(req.params.id).populate('teacherId');
    if (!batch) {
      return res.status(404).json({ success: false, message: 'Batch not found' });
    }
    res.json({ success: true, data: batch });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error });
  }
};

export const createBatch = async (req: Request, res: Response) => {
  try {
    const batch = await Batch.create(req.body);
    res.status(201).json({ success: true, data: batch });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Failed to create batch', error });
  }
};

export const updateBatch = async (req: Request, res: Response) => {
  try {
    const batch = await Batch.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!batch) {
      return res.status(404).json({ success: false, message: 'Batch not found' });
    }
    res.json({ success: true, data: batch });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Failed to update batch', error });
  }
};

export const deleteBatch = async (req: Request, res: Response) => {
  try {
    const batch = await Batch.findByIdAndDelete(req.params.id);
    if (!batch) {
      return res.status(404).json({ success: false, message: 'Batch not found' });
    }
    res.json({ success: true, message: 'Batch deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete batch', error });
  }
};
