import mongoose from 'mongoose';

const pitchSchema = new mongoose.Schema({
  startupName: { type: String, required: true },
  videoUrl: { type: String, required: true },
  description: { type: String, required: true },
  fundingNeeded: { type: String, required: true },
  growthPlan: { type: String, required: true },
  status: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' },
  entrepreneurId: { type: String, default: 'anonymous_entrepreneur' }, // Proxy for an actual user
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Pitch', pitchSchema);
