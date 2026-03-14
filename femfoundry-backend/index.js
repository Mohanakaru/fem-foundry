import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import expansionRoutes from './routes/expansionRoutes.js';
import groupRoutes from './routes/groupRoutes.js';
import pitchRoutes from './routes/pitchRoutes.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

// Ensure uploads directory exists for pitch videos
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('Created uploads directory');
}

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(uploadsDir));

// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/femfoundry';
mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB local instance'))
  .catch(err => console.error('MongoDB connection error:', err));

const PORT = 5000;

// In-Memory Data
let posts = [
  { id: 1, author: "Maria L.", avatar: "https://i.pravatar.cc/150?u=maria", text: "Looking for a marketing co-founder for my sustainable beauty brand. What channels have worked best for you in the early days?", title: "How to market a new sustainable beauty startup?", time: "3h ago", tags: ["Marketing", "Beauty"], likes: 12, comments: 5, commentsList: [] },
  { id: 2, author: "Jasmine K.", avatar: "https://i.pravatar.cc/150?u=jasmine", text: "Need a technical co-founder for an EdTech platform. Equity split negotiable.", title: "Seeking Technical Co-Founder", time: "1d ago", tags: ["Tech", "EdTech"], likes: 8, comments: 2, commentsList: [] },
  { id: 3, author: "Riya P.", avatar: "https://i.pravatar.cc/150?u=riya", text: "Seeking advice on supply chain management for D2C brand.", title: "Supply Chain Advice needed", time: "2d ago", tags: ["Operations", "D2C"], likes: 15, comments: 9, commentsList: [] },
];

let requests = [
  { id: 1, title: "Marketing Co-Founder", startup: "Eco Packaging Startup", skills: ["Digital Marketing", "Branding", "B2B Sales"], description: "We are looking for an experienced marketer to lead our go-to-market strategy for sustainable D2C packaging solutions.", authorInitials: "PR" },
  { id: 2, title: "Technical Co-Founder", startup: "AI Tutor", skills: ["Python", "React", "AI/ML"], description: "Building an AI-driven tutoring platform. Looking for a tech lead.", authorInitials: "JD" },
];

// API data moved to DB

// Removing in-memory expansions array as it is now in MongoDB

let feedbacks = [
  { id: 1, title: "AI-based tutoring platform", author: "Maria L.", authorInitials: "ML", time: "1d ago", question: "Do you think this idea has strong market demand compared to traditional edtech platforms?", replies: [{ id: 1, author: "Amit J.", authorInitials: "AJ", text: "Yes, personalization is key right now. If your AI can adapt to learning paces, it has a huge advantage over static video courses." }] }
];

let messages = [
  { id: 1, sender: "Rahul M.", type: "received", text: "Hello, I saw your marketing experience. Would you like to collaborate?", time: "10:30 AM" },
  { id: 2, sender: "Me", type: "sent", text: "Yes, I would love to discuss further.", time: "10:42 AM" },
];

// Routes

// 1. Forum
app.get('/api/forum/posts', (req, res) => res.json(posts));
app.post('/api/forum/posts', (req, res) => {
  const newPost = { 
    id: Date.now(), 
    author: "Me", 
    avatar: "https://i.pravatar.cc/150?u=me", 
    ...req.body, 
    likes: 0, 
    comments: 0, 
    commentsList: [],
    time: "Just now" 
  };
  posts.unshift(newPost);
  res.status(201).json(newPost);
});

app.post('/api/forum/posts/:id/like', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (post) {
    post.likes += 1;
    res.json(post);
  } else {
    res.status(404).send("Not found");
  }
});

app.post('/api/forum/posts/:id/comment', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (post && req.body.text) {
    post.comments += 1;
    post.commentsList.push({ author: "Me", text: req.body.text, time: "Just now" });
    res.json(post);
  } else {
    res.status(404).send("Not found");
  }
});

// 2. Collab Requests
app.get('/api/collab/requests', (req, res) => res.json(requests));
app.post('/api/collab/apply', (req, res) => {
  // Mock handling the application logic
  res.status(200).json({ message: "Application sent successfully to the founder!" });
});

// 3. Regional Team Builder (Now handled via MongoDB routes)
app.use('/api/expansion', expansionRoutes);

// 4. Direct Messaging 
app.get('/api/messages', (req, res) => res.json(messages));
app.post('/api/messages', (req, res) => {
  const { text } = req.body;
  const msg = { id: Date.now(), sender: "Me", type: "sent", text, time: "Just now" };
  messages.push(msg);
  
  // Fake AI Response
  const aiMsg = {
    id: Date.now() + 1,
    sender: "Rahul M. (AI Auto-Reply)",
    type: "received",
    text: `Thanks for reaching out! Let's schedule a call to discuss this further.`,
    time: "Just now"
  };
  setTimeout(() => {
    messages.push(aiMsg);
  }, 1000); // simulate delay but we return the sent msg immediately so the client can fetch it later OR we can return both.
  
  // For simplicity, we just return the user message, and the client will poll or we can just return both
  res.status(201).json({ sent: msg, reply: aiMsg });
});

// 5. Feedback
app.get('/api/feedback/requests', (req, res) => res.json(feedbacks));
app.post('/api/feedback/requests/:id/reply', (req, res) => {
  const feedbackId = parseInt(req.params.id);
  const feedback = feedbacks.find(f => f.id === feedbackId);
  if (feedback) {
    const reply = { id: Date.now(), author: "Me", authorInitials: "ME", text: req.body.text };
    feedback.replies.push(reply);
    res.status(201).json(reply);
  } else {
    res.status(404).send("Not found");
  }
});

// 6. Industry Groups
app.use('/api/groups', groupRoutes);

// 7. Pitches
app.use('/api/pitches', pitchRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
