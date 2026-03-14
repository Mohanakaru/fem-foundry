import mongoose from 'mongoose';

const groupCommentSchema = new mongoose.Schema({
  postId: { type: mongoose.Schema.Types.ObjectId, ref: 'GroupPost', required: true },
  userId: { type: String, required: true },
  userName: { type: String, default: 'Anonymous Founder' },
  userInitials: { type: String, default: 'AF' },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('GroupComment', groupCommentSchema);
