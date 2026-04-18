'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';

export default function AddReceiptModal({ close }) {

  const { receipts, setReceipts } = useApp();

  const [form, setForm] = useState({
    title:'', payer:'', amount:'',
    date:'', category:'', method:'',
    description:''
  });

  const submit = () => {
    setReceipts([...receipts, { ...form, id: Date.now() }]);
    close();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">

        <span className="modal-close" onClick={close}>×</span>
        <h3>Add New Receipt</h3>

        <input className="modal-input" placeholder="Title"
          onChange={e=>setForm({...form,title:e.target.value})}/>

        <input className="modal-input" placeholder="Payer"
          onChange={e=>setForm({...form,payer:e.target.value})}/>

        <input className="modal-input" placeholder="Amount"
          onChange={e=>setForm({...form,amount:e.target.value})}/>

        <input className="modal-input" placeholder="Date"
          onChange={e=>setForm({...form,date:e.target.value})}/>

        <select className="modal-input"
          onChange={e=>setForm({...form,category:e.target.value})}>
          <option>Select category</option>
          <option>Tithes & Offerings</option>
          <option>Special Offerings</option>
        </select>

        <select className="modal-input"
          onChange={e=>setForm({...form,method:e.target.value})}>
          <option>Select payment method</option>
          <option>Cash</option>
          <option>Check</option>
        </select>

        <textarea className="modal-textarea"
          placeholder="Description"
          onChange={e=>setForm({...form,description:e.target.value})}/>

        <div className="modal-footer">
          <button className="btn-primary" onClick={submit}>Add Receipt</button>
          <button className="btn-cancel" onClick={close}>Cancel</button>
        </div>

      </div>
    </div>
  );
}