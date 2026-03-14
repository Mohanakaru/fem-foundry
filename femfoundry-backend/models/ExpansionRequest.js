import mongoose from 'mongoose';

const roleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  location: { type: String, required: true }
});

const ExpansionRequestSchema = new mongoose.Schema({
  startupId: { type: String, required: true, default: "mock_startup_id" }, 
  founderId: { type: String, required: true, default: "mock_founder_id" },
  startupName: { type: String, required: true },
  hqCity: { type: String, required: true },
  targetCity: { type: String, required: true },
  description: { type: String, required: true },
  roles: [roleSchema],
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('ExpansionRequest', ExpansionRequestSchema, 'expansion_requests');
