'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';

export default function EditReceiptModal({ data, close }) {

  const { receipts, setReceipts } = useApp();
  const [form, setForm] = useState(data);

  const update = () => {
    setReceipts(receipts.map(r => r.id === data.id ? form : r));
    close();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">

        <span className="modal-close" onClick={close}>×</span>
        <h3>Edit Receipt</h3>

        <input className="modal-input" value={form.title}
          onChange={e=>setForm({...form,title:e.target.value})}/>

        <input className="modal-input" value={form.payer}
          onChange={e=>setForm({...form,payer:e.target.value})}/>

        <input className="modal-input" value={form.amount}
          onChange={e=>setForm({...form,amount:e.target.value})}/>

        <textarea className="modal-textarea" value={form.description}
          onChange={e=>setForm({...form,description:e.target.value})}/>

        <div className="modal-footer">
          <button className="btn-primary" onClick={update}>Update Receipt</button>
          <button className="btn-cancel" onClick={close}>Cancel</button>
        </div>

      </div>
    </div>
  );
}