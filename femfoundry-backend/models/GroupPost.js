import mongoose from 'mongoose';

const groupPostSchema = new mongoose.Schema({
  groupId: { type: mongoose.Schema.Types.ObjectId, ref: 'IndustryGroup', required: true },
  authorId: { type: String, required: true }, // Simple string for user
  authorName: { type: String, default: 'Anonymous Founder' },
  authorInitials: { type: String, default: 'AF' },
  title: { type: String, required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('GroupPost', groupPostSchema);
