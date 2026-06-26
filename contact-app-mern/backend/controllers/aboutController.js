import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const uploadImage = (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  const uploadsDir = path.join(__dirname, '..', 'uploads');
  if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);
  const dest = path.join(uploadsDir, req.file.originalname);
  fs.rename(req.file.path, dest, (err) => {
    if (err) return res.status(500).json({ message: 'File save error' });
    res.json({ message: 'File uploaded', filename: req.file.originalname, path: `/uploads/${req.file.originalname}` });
  });
};
