import { Router } from 'express';
import Group from '../models/Group.js';
import { getBalances, getSettlements } from '../utils/balances.js';

const router = Router();
// Sends async errors to the error handler
const wrap = (fn) => (req, res, next) => fn(req, res).catch(next);

const view = (group) => ({
  ...group.toObject(),
  settlements: getSettlements(getBalances(group.members, group.expenses)),
});

async function findGroup(req, res) {
  const group = await Group.findById(req.params.id);
  if (!group) res.status(404).json({ error: 'Group not found' });
  return group;
}

router.get('/', wrap(async (req, res) => {
  res.json(await Group.find().select('name').sort('-createdAt'));
}));

router.post('/', wrap(async (req, res) => {
  const { name, members } = req.body ?? {};
  const group = await Group.create({ name, members });
  res.status(201).json(view(group));
}));

router.get('/:id', wrap(async (req, res) => {
  const group = await findGroup(req, res);
  if (group) res.json(view(group));
}));

router.post('/:id/expenses', wrap(async (req, res) => {
  const group = await findGroup(req, res);
  if (!group) return;
  const { description, amount, paidBy } = req.body ?? {};
  if (!group.members.includes(paidBy)) return res.status(400).json({ error: 'Payer must be a group member' });
  const paisa = Math.round(Number(amount) * 100);
  if (!Number.isSafeInteger(paisa) || paisa < 1) return res.status(400).json({ error: 'Amount must be a positive number' });
  group.expenses.push({ description, amount: paisa, paidBy });
  await group.save();
  res.status(201).json(view(group));
}));

router.put('/:id/expenses/:expenseId', wrap(async (req, res) => {
  const group = await findGroup(req, res);
  if (!group) return;
  const item = group.expenses.id(req.params.expenseId);
  if (!item) return res.status(404).json({ error: 'Expense not found' });
  const { description, amount, paidBy } = req.body ?? {};
  if (!group.members.includes(paidBy)) return res.status(400).json({ error: 'Payer must be a group member' });
  const paisa = Math.round(Number(amount) * 100);
  if (!Number.isSafeInteger(paisa) || paisa < 1) return res.status(400).json({ error: 'Amount must be a positive number' });
  item.description = description;
  item.amount = paisa;
  item.paidBy = paidBy;
  await group.save();
  res.json(view(group));
}));

router.delete('/:id/expenses/:expenseId', wrap(async (req, res) => {
  const group = await findGroup(req, res);
  if (!group) return;
  const item = group.expenses.id(req.params.expenseId);
  if (!item) return res.status(404).json({ error: 'Expense not found' });
  item.deleteOne();
  await group.save();
  res.json(view(group));
}));

export default router;
