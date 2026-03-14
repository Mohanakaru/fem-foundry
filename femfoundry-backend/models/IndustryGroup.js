import mongoose from 'mongoose';

const industryGroupSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  color: { type: String, default: 'blue' }, // Used for UI
  members: [{ type: String }], // Array of user IDs or names
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('IndustryGroup', industryGroupSchema);
