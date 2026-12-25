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
