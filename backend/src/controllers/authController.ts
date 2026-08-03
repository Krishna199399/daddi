import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin';
import { config } from '../config/env';

const signToken = (id: string, email: string, role: string) =>
  jwt.sign({ id, email, role }, config.JWT_SECRET, { expiresIn: config.JWT_EXPIRES_IN as any });

export const login = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ success: false, message: 'Email and password are required' });
    return;
  }
  const admin = await Admin.findOne({ email: email.toLowerCase() });
  if (!admin || !(await admin.comparePassword(password))) {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
    return;
  }
  const token = signToken(admin.id, admin.email, admin.role);
  res.json({ success: true, token, admin: { id: admin.id, email: admin.email, name: admin.name, role: admin.role } });
};

export const getMe = async (req: any, res: Response): Promise<void> => {
  const admin = await Admin.findById(req.admin.id).select('-password');
  res.json({ success: true, data: admin });
};

export const changePassword = async (req: any, res: Response): Promise<void> => {
  const { currentPassword, newPassword } = req.body;
  const admin = await Admin.findById(req.admin.id);
  if (!admin || !(await admin.comparePassword(currentPassword))) {
    res.status(400).json({ success: false, message: 'Current password is wrong' });
    return;
  }
  admin.password = newPassword;
  await admin.save();
  res.json({ success: true, message: 'Password changed successfully' });
};
