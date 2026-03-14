import IndustryGroup from '../models/IndustryGroup.js';
import GroupPost from '../models/GroupPost.js';
import GroupComment from '../models/GroupComment.js';

// 1. Get all groups
export const getAllGroups = async (req, res) => {
  try {
    let groups = await IndustryGroup.find().sort({ createdAt: -1 });
    
    // Auto-seed if empty
    if (groups.length === 0) {
      const defaultGroups = [
        { name: "Food Startups", description: "Network and grow your food & beverage start-up.", members: [], color: "orange" },
        { name: "Technology Startups", description: "Connect with tech innovators and developers.", members: [], color: "blue" },
        { name: "Fashion Businesses", description: "Discuss apparel, sustainable fashion, and trends.", members: [], color: "pink" },
        { name: "Healthcare Startups", description: "Innovations in medical tech and services.", members: [], color: "green" },
        { name: "EdTech Innovators", description: "Shaping the future of education.", members: [], color: "purple" },
        { name: "Eco/Sustainable", description: "Green businesses making an impact.", members: [], color: "emerald" }
      ];
      await IndustryGroup.insertMany(defaultGroups);
      groups = await IndustryGroup.find().sort({ createdAt: -1 });
    }

    res.status(200).json(groups);
  } catch (error) {
    res.status(500).json({ message: "Error fetching groups", error: error.message });
  }
};

// 2. Join group
export const joinGroup = async (req, res) => {
  try {
    const { groupId, userId } = req.body;
    const group = await IndustryGroup.findById(groupId);
    if (!group) return res.status(404).json({ message: 'Group not found' });
    
    // Check if already a member
    if (!group.members.includes(userId)) {
      group.members.push(userId);
      await group.save();
    }
    
    res.status(200).json({ message: 'Joined group successfully', group });
  } catch (error) {
    res.status(500).json({ message: "Error joining group", error: error.message });
  }
};

// 3. Leave group
export const leaveGroup = async (req, res) => {
  try {
    const { groupId, userId } = req.body;
    const group = await IndustryGroup.findById(groupId);
    if (!group) return res.status(404).json({ message: 'Group not found' });
    
    group.members = group.members.filter(member => member !== userId);
    await group.save();
    
    res.status(200).json({ message: 'Left group successfully', group });
  } catch (error) {
    res.status(500).json({ message: "Error leaving group", error: error.message });
  }
};

// 4. Get group details
export const getGroupById = async (req, res) => {
  try {
    const { groupId } = req.params;
    const group = await IndustryGroup.findById(groupId);
    if (!group) return res.status(404).json({ message: 'Group not found' });
    
    res.status(200).json(group);
  } catch (error) {
    res.status(500).json({ message: "Error fetching group", error: error.message });
  }
};

// 5. Get group posts (including comments)
export const getGroupPosts = async (req, res) => {
  try {
    const { groupId } = req.params;
    const posts = await GroupPost.find({ groupId }).sort({ createdAt: -1 }).lean();
    
    // For each post get the comments as well
    const postsWithComments = await Promise.all(posts.map(async (post) => {
      const comments = await GroupComment.find({ postId: post._id }).sort({ createdAt: 1 });
      return { ...post, comments };
    }));

    res.status(200).json(postsWithComments);
  } catch (error) {
    res.status(500).json({ message: "Error fetching group posts", error: error.message });
  }
};

// 6. Create group post
export const createGroupPost = async (req, res) => {
  try {
    const { groupId, authorId, authorName, authorInitials, title, content } = req.body;
    
    const newPost = new GroupPost({
      groupId,
      authorId,
      authorName: authorName || 'Anonymous Founder', // Ensure these exist when posting
      authorInitials: authorInitials || 'AF',
      title,
      content
    });

    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (error) {
    res.status(500).json({ message: "Error creating post", error: error.message });
  }
};

// 7. Add comment to post
export const addGroupComment = async (req, res) => {
  try {
    const { postId, userId, userName, userInitials, message } = req.body;
    
    const newComment = new GroupComment({
      postId,
      userId,
      userName: userName || 'Anonymous Founder',
      userInitials: userInitials || 'AF',
      message
    });

    const savedComment = await newComment.save();
    res.status(201).json(savedComment);
  } catch (error) {
    res.status(500).json({ message: "Error adding comment", error: error.message });
  }
};
