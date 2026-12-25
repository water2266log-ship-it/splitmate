import test from 'node:test';
import assert from 'node:assert/strict';
import { getBalances, getSettlements } from '../src/utils/balances.js';

test('uneven amounts still add up to zero', () => {
  const b = getBalances(['A', 'B', 'C'], [{ amount: 100, paidBy: 'A' }]);
  assert.deepEqual(b, { A: 66, B: -33, C: -33 });
});

test('settlements pay back the person owed', () => {
  assert.deepEqual(getSettlements({ A: 50, B: -50 }), [{ from: 'B', to: 'A', amount: 50 }]);
});

test('no expenses means nothing to settle', () => {
  assert.deepEqual(getSettlements(getBalances(['A', 'B'], [])), []);
});

test('balances three or more people across multiple expenses', () => {
  const balances = getBalances(
    ['A', 'B', 'C'],
    [
      { amount: 300, paidBy: 'A' },
      { amount: 60, paidBy: 'B' },
    ],
  );
  assert.deepEqual(balances, { A: 180, B: -60, C: -120 });
});

test('settlements handle multiple creditors and debtors', () => {
  assert.deepEqual(
    getSettlements({ A: 180, B: -60, C: -120, D: 0 }),
    [
      { from: 'B', to: 'A', amount: 60 },
      { from: 'C', to: 'A', amount: 120 },
    ],
  );
});
