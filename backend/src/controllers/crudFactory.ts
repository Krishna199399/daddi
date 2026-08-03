import { Request, Response } from 'express';
import mongoose, { Model } from 'mongoose';

export const createCRUD = (Model: Model<any>, sortField = 'order') => ({
  // GET all (public, active only, sorted)
  getAll: async (req: Request, res: Response) => {
    try {
      if (mongoose.connection.readyState !== 1) {
        return res.json({ success: true, data: [] });
      }
      const isAdmin = req.query.admin === 'true';
      const filter = isAdmin ? {} : { active: true };
      const docs = await Model.find(filter).sort({ [sortField]: 1, createdAt: -1 });
      res.json({ success: true, data: docs });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  // GET one by ID
  getOne: async (req: Request, res: Response) => {
    try {
      if (mongoose.connection.readyState !== 1) {
        return res.status(404).json({ success: false, message: 'DB not connected' });
      }
      const doc = await Model.findById(req.params.id);
      if (!doc) return res.status(404).json({ success: false, message: 'Not found' });
      res.json({ success: true, data: doc });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  // POST create
  create: async (req: Request, res: Response) => {
    try {
      const doc = await Model.create(req.body);
      res.status(201).json({ success: true, data: doc });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  },

  // PUT update
  update: async (req: Request, res: Response) => {
    try {
      const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!doc) return res.status(404).json({ success: false, message: 'Not found' });
      res.json({ success: true, data: doc });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  },

  // DELETE
  remove: async (req: Request, res: Response) => {
    try {
      const doc = await Model.findByIdAndDelete(req.params.id);
      if (!doc) return res.status(404).json({ success: false, message: 'Not found' });
      res.json({ success: true, message: 'Deleted successfully' });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },

  // PATCH bulk reorder: [{ id, order }]
  reorder: async (req: Request, res: Response) => {
    try {
      const items: { id: string; order: number }[] = req.body;
      await Promise.all(
        items.map(({ id, order }) => Model.findByIdAndUpdate(id, { order }))
      );
      res.json({ success: true, message: 'Reordered successfully' });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  },
});
