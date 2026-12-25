import mongoose from 'mongoose';

const expense = new mongoose.Schema({
  description: { type: String, required: true, trim: true, maxlength: 100 },
  amount: { type: Number, required: true, min: 1 }, // paisa, to avoid decimal errors
  paidBy: { type: String, required: true },
}, { timestamps: true });

const group = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 50 },
  members: {
    type: [{ type: String, trim: true, required: true }],
    validate: [(m) => m.length >= 2 && new Set(m).size === m.length, 'Add at least 2 different members'],
  },
  expenses: [expense],
}, { timestamps: true });

export default mongoose.model('Group', group);
