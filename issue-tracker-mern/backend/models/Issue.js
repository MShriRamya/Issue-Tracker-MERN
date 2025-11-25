import mongoose from 'mongoose';

const issueSchema = new mongoose.Schema({
  title: String,
  owner: String,
  status: { type: String, enum: ['Open', 'Assigned', 'Closed'] },
  created: { type: Date, default: Date.now },
  effort: Number,
  due: Date
});

export default mongoose.model('Issue', issueSchema);
