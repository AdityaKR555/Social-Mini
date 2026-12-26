import { useEffect, useRef } from 'react';

// The <dialog> element handles focus and the Escape key for us
export default function ConfirmModal({ onCancel, onConfirm }) {
  const ref = useRef(null);
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);

  return (
    <dialog ref={ref} className="modal" onClose={onCancel}>
      <h2>Log out of Social Mini?</h2>
      <p className="muted">You will need your email and password to log in again.</p>
      <div className="modal-actions">
        <button className="btn ghost" onClick={onCancel} autoFocus>Cancel</button>
        <button className="btn" onClick={onConfirm}>Log out</button>
      </div>
    </dialog>
  );
}
