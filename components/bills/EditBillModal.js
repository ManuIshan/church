'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';

export default function EditBillModal({ data, close }) {

  const { bills, setBills } = useApp();
  const [form, setForm] = useState(data);

  const update = () => {
    setBills(bills.map(b => b.id === data.id ? form : b));
    close();
  };

  return (
    <div className="modal-overlay">

      <div className="modal-box">

        <span className="modal-close" onClick={close}>×</span>

        <h3>Edit Bill</h3>

        <label className="modal-label">Title *</label>
        <input className="modal-input"
          value={form.title}
          onChange={e=>setForm({...form,title:e.target.value})}
        />

        <label className="modal-label">Vendor *</label>
        <input className="modal-input"
          value={form.vendor}
          onChange={e=>setForm({...form,vendor:e.target.value})}
        />

        <label className="modal-label">Amount *</label>
        <input className="modal-input"
          value={form.amount}
          onChange={e=>setForm({...form,amount:e.target.value})}
        />

        <label className="modal-label">Description</label>
        <textarea className="modal-textarea"
          value={form.description}
          onChange={e=>setForm({...form,description:e.target.value})}
        />

        <div className="modal-footer">
          <button className="btn-primary" onClick={update}>
            Update Bill
          </button>

          <button className="btn-cancel" onClick={close}>
            Cancel
          </button>
        </div>

      </div>

    </div>
  );
}