import express from 'express';
import {
  getAllGroups,
  joinGroup,
  leaveGroup,
  getGroupById,
  getGroupPosts,
  createGroupPost,
  addGroupComment
} from '../controllers/groupController.js';

const router = express.Router();

router.get('/', getAllGroups);
router.post('/join', joinGroup);
router.post('/leave', leaveGroup);
router.get('/:groupId', getGroupById);
router.get('/:groupId/posts', getGroupPosts);
router.post('/post', createGroupPost);
router.post('/comment', addGroupComment);

export default router;
