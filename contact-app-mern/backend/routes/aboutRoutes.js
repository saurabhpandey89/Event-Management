import express from 'express';
import multer from 'multer';
import { uploadImage } from '../controllers/aboutController.js';

const router = express.Router();
const upload = multer({ dest: 'temp_uploads/' });

router.post('/upload', upload.single('image'), uploadImage);

export default router;
