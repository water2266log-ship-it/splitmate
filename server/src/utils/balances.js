// Every expense is split equally. Leftover paisa go to the first members.
export function getBalances(members, expenses) {
  const balances = Object.fromEntries(members.map((m) => [m, 0]));
  for (const { amount, paidBy } of expenses) {
    const share = Math.floor(amount / members.length);
    const extra = amount % members.length;
    balances[paidBy] += amount;
    members.forEach((m, i) => { balances[m] -= share + (i < extra ? 1 : 0); });
  }
  return balances;
}

// Match people who owe with people who are owed.
export function getSettlements(balances) {
  const list = Object.entries(balances).map(([name, value]) => ({ name, value }));
  const debtors = list.filter((p) => p.value < 0);
  const creditors = list.filter((p) => p.value > 0);
  const result = [];
  let i = 0, j = 0;
  while (i < debtors.length && j < creditors.length) {
    const amount = Math.min(-debtors[i].value, creditors[j].value);
    result.push({ from: debtors[i].name, to: creditors[j].name, amount });
    debtors[i].value += amount;
    creditors[j].value -= amount;
    if (debtors[i].value === 0) i++;
    if (creditors[j].value === 0) j++;
  }
  return result;
}
