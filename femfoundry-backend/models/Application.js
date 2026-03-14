import mongoose from 'mongoose';

const ApplicationSchema = new mongoose.Schema({
  requestId: { type: mongoose.Schema.Types.ObjectId, ref: 'ExpansionRequest', required: true },
  applicantId: { type: String, required: true, default: "mock_applicant_id" },
  name: { type: String, required: true },
  city: { type: String, required: true },
  skills: [String],
  experience: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
  appliedAt: { type: Date, default: Date.now }
});

export default mongoose.model('Application', ApplicationSchema, 'applications');
