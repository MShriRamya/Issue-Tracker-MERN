import express from 'express';
import Issue from '../models/Issue.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const issues = await Issue.find();
  res.json(issues);
});

router.post('/', async (req, res) => {
  const issueData = req.body;
  const issue = new Issue(issueData);
  await issue.save();
  res.json(issue);
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const issue = await Issue.findByIdAndUpdate(id, req.body, { new: true });
  res.json(issue);
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  await Issue.findByIdAndDelete(id);
  res.json({ success: true });
});

export default router;
