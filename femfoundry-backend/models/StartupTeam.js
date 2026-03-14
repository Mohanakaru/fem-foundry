import mongoose from 'mongoose';

const StartupTeamSchema = new mongoose.Schema({
  requestId: { type: mongoose.Schema.Types.ObjectId, ref: 'ExpansionRequest' },
  startupId: { type: String, required: true, default: "mock_startup_id" },
  memberId: { type: String, required: true },
  name: { type: String, required: true },
  role: { type: String, required: true },
  location: { type: String, required: true },
  joinedAt: { type: Date, default: Date.now }
});

export default mongoose.model('StartupTeam', StartupTeamSchema, 'startup_teams');
