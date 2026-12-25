import { useEffect, useState } from 'react';
import { api } from './api.js';

const money = (paisa) => `Rs ${(paisa / 100).toFixed(2)}`;

export default function App() {
  const [groups, setGroups] = useState([]);
  const [group, setGroup] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState(null);

  // Runs a request, showing any error. Returns true on success.
  async function run(task) {
    setBusy(true);
    setError('');
    try { await task(); return true; }
    catch (err) { setError(err.message); return false; }
    finally { setBusy(false); }
  }

  const loadGroups = async () => setGroups(await api(''));
  useEffect(() => { run(loadGroups); }, []);

  async function submit(event, task) {
    event.preventDefault();
    const form = event.target;
    const values = Object.fromEntries(new FormData(form));
    if (await run(() => task(values))) form.reset();
  }

  const createGroup = async ({ name, members }) => {
    const list = members.split(',').map((m) => m.trim()).filter(Boolean);
    setGroup(await api('', 'POST', { name, members: list }));
    await loadGroups();
  };
  const addExpense = async (values) => setGroup(await api(`/${group._id}/expenses`, 'POST', values));
  const updateExpense = async (id, values) => {
    setGroup(await api(`/${group._id}/expenses/${id}`, 'PUT', values));
    setEditing(null);
  };
  const open = (id) => run(async () => setGroup(await api(`/${id}`)));
  const remove = (id) => run(async () => setGroup(await api(`/${group._id}/expenses/${id}`, 'DELETE')));

  return (
    <main>
      <h1>SplitMate</h1>
      <p>Share costs with flatmates and see who pays whom.</p>
      {error && <p role="alert">{error}</p>}

      <section>
        <h2>Groups</h2>
        {groups.map((g) => <button key={g._id} onClick={() => open(g._id)}>{g.name}</button>)}
        <form onSubmit={(e) => submit(e, createGroup)}>
          <input name="name" placeholder="Group name" required maxLength="50" />
          <input name="members" placeholder="Members: Asha, Bikash" required />
          <button disabled={busy}>Create group</button>
        </form>
      </section>

      {group && (
        <section key={group._id}>
          <h2>{group.name}</h2>
          <form onSubmit={(e) => submit(e, addExpense)}>
            <input name="description" placeholder="What was it for?" required maxLength="100" />
            <input name="amount" type="number" min="0.01" step="0.01" placeholder="Amount" required />
            <select name="paidBy">{group.members.map((m) => <option key={m}>{m}</option>)}</select>
            <button disabled={busy}>Add expense</button>
          </form>

          <h3>Who pays whom</h3>
          {group.settlements.length === 0 && <p>All settled.</p>}
          {group.settlements.map((s) => <p key={s.from + s.to}><b>{s.from}</b> pays <b>{s.to}</b> {money(s.amount)}</p>)}

          <h3>Expenses</h3>
          {group.expenses.length === 0 && <p>Add your first expense above.</p>}
          <ul>
            {group.expenses.map((x) => (
              <li key={x._id}>
                {editing === x._id ? (
                  <form onSubmit={(e) => submit(e, (values) => updateExpense(x._id, values))}>
                    <input name="description" defaultValue={x.description} required maxLength="100" />
                    <input name="amount" type="number" min="0.01" step="0.01" defaultValue={(x.amount / 100).toFixed(2)} required />
                    <select name="paidBy" defaultValue={x.paidBy}>
                      {group.members.map((m) => <option key={m}>{m}</option>)}
                    </select>
                    <button disabled={busy}>Save</button>
                    <button type="button" onClick={() => setEditing(null)} disabled={busy}>Cancel</button>
                  </form>
                ) : (
                  <>
                    <span>{x.description}: {money(x.amount)}, paid by {x.paidBy}</span>
                    <button onClick={() => setEditing(x._id)} disabled={busy}>Edit</button>
                    <button onClick={() => remove(x._id)} disabled={busy}>Delete</button>
                  </>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
