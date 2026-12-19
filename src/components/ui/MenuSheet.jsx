import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { api } from '../../api/client.js';
import { MenuEditor, PasswordForm } from './MenuEditor.jsx';

// Kept in memory only, so a page reload asks for it again
let savedPassword = '';

/** Bottom sheet for editing the menu: asks for the daily password, then shows the editor */
export function MenuSheet({ menu, onMenuChange, onClose }) {
  // With a password from earlier, check it first: it may be yesterday's by now
  const [mode, setMode] = useState(savedPassword ? 'checking' : 'password');

  async function unlock(password) {
    await api.unlockMenu(password);
    savedPassword = password;
    setMode('edit');
  }

  function forgetPassword() {
    savedPassword = '';
    setMode('password');
  }

  useEffect(() => {
    if (savedPassword) unlock(savedPassword).catch(forgetPassword);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.14 }}
      className="fixed inset-0 z-50 flex items-end justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Edit menu"
    >
      <button type="button" aria-label="Close" className="absolute inset-0 bg-black/40" onClick={onClose} />
      <motion.div
        initial={{ y: 48 }}
        animate={{ y: 0 }}
        exit={{ y: 48 }}
        transition={{ type: 'spring', stiffness: 520, damping: 38 }}
        className="relative w-full max-w-[480px] max-h-[90dvh] overflow-y-auto bg-bg p-5 pb-8"
        style={{ borderRadius: 'var(--radius-3) var(--radius-3) 0 0' }}
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg text-ink">{mode === 'edit' ? 'Edit menu' : 'Admin password'}</h3>
          <button type="button" onClick={onClose} aria-label="Close" className="w-11 h-11 flex items-center justify-center text-muted">
            <X size={20} strokeWidth={1.8} />
          </button>
        </div>
        {mode === 'password' && <PasswordForm onSubmit={unlock} onCancel={onClose} />}
        {mode === 'edit' && (
          <MenuEditor
            menu={menu}
            password={savedPassword}
            onChange={onMenuChange}
            onWrongPassword={forgetPassword}
            onDone={onClose}
          />
        )}
      </motion.div>
    </motion.div>
  );
}
