import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import Pitch from '../models/Pitch.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Multer storage: save to backend's uploads folder
const uploadsDir = path.join(path.dirname(__dirname), 'uploads');
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

// POST: Upload Pitch
router.post('/upload', upload.single('video'), async (req, res) => {
  try {
    const { startupName, description, fundingNeeded, growthPlan } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ error: 'Video file is required' });
    }

    // Store URL path for frontend: e.g. "uploads/video-123.mp4"
    const videoUrl = 'uploads/' + req.file.filename;

    const newPitch = new Pitch({
      startupName,
      videoUrl,
      description,
      fundingNeeded,
      growthPlan
    });

    await newPitch.save();
    res.status(201).json({ message: 'Pitch uploaded successfully', pitch: newPitch });
  } catch (error) {
    console.error('Error uploading pitch:', error);
    res.status(500).json({ error: 'Server error while uploading pitch' });
  }
});

// GET: Fetch all pitches
router.get('/', async (req, res) => {
  try {
    const pitches = await Pitch.find().sort({ createdAt: -1 });
    res.status(200).json(pitches);
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching pitches' });
  }
});

// PATCH: Verify Pitch
router.patch('/:id/verify', async (req, res) => {
  try {
    const { id } = req.params;
    const updatedPitch = await Pitch.findByIdAndUpdate(
      id,
      { status: 'verified' },
      { new: true }
    );
    
    if (!updatedPitch) {
      return res.status(404).json({ error: 'Pitch not found' });
    }

    res.status(200).json({ message: 'Pitch verified successfully', pitch: updatedPitch });
  } catch (error) {
    res.status(500).json({ error: 'Server error verifying pitch' });
  }
});

export default router;
