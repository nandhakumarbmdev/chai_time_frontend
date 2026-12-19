import { useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Trash2 } from 'lucide-react';
import { api } from '../../api/client.js';
import { iconForDrink } from '../../utils/iconForDrink.jsx';
import { formatPrice } from '../../utils/price.js';
import { Button } from './Button.jsx';

const INPUT = 'w-full min-h-[48px] px-3 text-base bg-surface text-ink border-[1.5px] border-line';
const INPUT_STYLE = { borderRadius: 'var(--radius-1)' };
const TILE = 'flex items-center gap-2 px-3 min-h-[52px] border-[1.5px] font-bold text-sm text-left bg-surface text-ink hover:bg-surface-2';

export function PasswordForm({ onSubmit, onCancel }) {
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await onSubmit(password);
    } catch (err) {
      toast.error(err.message);
      setPassword('');
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <input
        type="password"
        inputMode="numeric"
        autoComplete="off"
        autoFocus
        aria-label="Admin password"
        placeholder="Admin password"
        value={password}
        onChange={(e) => setPassword(e.target.value.replace(/\D/g, ''))}
        className={INPUT}
        style={INPUT_STYLE}
      />
      <div className="flex gap-2">
        <Button className="flex-1" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="primary" className="flex-1" loading={busy} disabled={!password}>Unlock</Button>
      </div>
    </form>
  );
}

/** Add, rename, reprice and delete drinks in place of the drink grid */
export function MenuEditor({ menu, password, onChange, onWrongPassword, onDone }) {
  const [editing, setEditing] = useState(null); // null | { id?, name, price }
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [busy, setBusy] = useState(false);

  function open(item) {
    setConfirmDelete(false);
    setEditing(item ? { id: item._id, name: item.name, price: String(item.price ?? 0) } : { name: '', price: '' });
  }

  async function save(call, message) {
    setBusy(true);
    try {
      await call();
      await onChange();
      toast.success(message);
      setEditing(null);
    } catch (err) {
      if (err.status === 401) onWrongPassword();
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }

  function submit(e) {
    e.preventDefault();
    const body = { name: editing.name.trim(), price: Number(editing.price) };
    if (editing.id) save(() => api.updateMenuItem(password, editing.id, body), 'Drink updated');
    else save(() => api.createMenuItem(password, body), 'Drink added');
  }

  if (editing) {
    return (
      <form onSubmit={submit} className="space-y-3">
        <label className="block text-sm text-muted">
          Drink name
          <input
            autoFocus
            required
            maxLength={30}
            value={editing.name}
            onChange={(e) => setEditing({ ...editing, name: e.target.value })}
            className={INPUT}
            style={INPUT_STYLE}
          />
        </label>
        <label className="block text-sm text-muted">
          Price (₹)
          <input
            type="number"
            inputMode="numeric"
            required
            min={0}
            max={10000}
            step={1}
            value={editing.price}
            onChange={(e) => setEditing({ ...editing, price: e.target.value })}
            className={INPUT}
            style={INPUT_STYLE}
          />
        </label>
        <div className="flex gap-2">
          <Button className="flex-1" disabled={busy} onClick={() => setEditing(null)}>Cancel</Button>
          <Button type="submit" variant="primary" className="flex-1" loading={busy}>Save</Button>
        </div>
        {editing.id && (
          <Button
            variant="quiet"
            icon={Trash2}
            className="w-full"
            disabled={busy}
            onClick={() =>
              confirmDelete
                ? save(() => api.deleteMenuItem(password, editing.id), 'Drink deleted')
                : setConfirmDelete(true)
            }
          >
            {confirmDelete ? 'Tap again to delete' : 'Delete drink'}
          </Button>
        )}
      </form>
    );
  }

  return (
    <>
      <p className="text-sm text-muted mb-2">Tap a drink to change or delete it.</p>
      <div className="grid grid-cols-2 gap-2">
        {menu.map((item) => {
          const Icon = iconForDrink(item.name);
          return (
            <button key={item._id} type="button" onClick={() => open(item)} className={`${TILE} border-line`} style={{ borderRadius: 'var(--radius-2)' }}>
              <Icon size={18} strokeWidth={1.8} />
              <span className="truncate flex-1">{item.name}</span>
              <span className="shrink-0 text-xs tabular-nums text-muted">{formatPrice(item.price)}</span>
            </button>
          );
        })}
        <button type="button" onClick={() => open(null)} className={`${TILE} border-dashed border-line justify-center`} style={{ borderRadius: 'var(--radius-2)' }}>
          <Plus size={18} strokeWidth={1.8} /> Add drink
        </button>
      </div>
      <Button className="w-full mt-3" onClick={onDone}>Done</Button>
    </>
  );
}
