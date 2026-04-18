'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';

export default function AddBillModal({ close }) {

  const { bills, setBills } = useApp();

  const [form, setForm] = useState({
    title:'',
    vendor:'',
    amount:'',
    dueDate:'',
    category:'',
    status:'pending',
    description:''
  });

  const submit = () => {
    setBills([...bills, { ...form, id: Date.now() }]);
    close();
  };

  return (
    <div className="modal-overlay">

      <div className="modal-box">

        <span className="modal-close" onClick={close}>×</span>

        <h3>Add New Bill</h3>

        <label className="modal-label">Title *</label>
        <input className="modal-input" placeholder="e.g., Electricity Bill"
          onChange={e=>setForm({...form,title:e.target.value})}
        />

        <label className="modal-label">Vendor *</label>
        <input className="modal-input" placeholder="e.g., Power Company"
          onChange={e=>setForm({...form,vendor:e.target.value})}
        />

        <label className="modal-label">Amount *</label>
        <input className="modal-input" placeholder="0.00"
          onChange={e=>setForm({...form,amount:e.target.value})}
        />

        <label className="modal-label">Due Date *</label>
        <input className="modal-input" placeholder="mm/dd/yyyy"
          onChange={e=>setForm({...form,dueDate:e.target.value})}
        />

        <label className="modal-label">Category *</label>
        <input className="modal-input" placeholder="Utilities, Maintenance"
          onChange={e=>setForm({...form,category:e.target.value})}
        />

        <label className="modal-label">Status</label>
        <select className="modal-input"
          onChange={e=>setForm({...form,status:e.target.value})}
        >
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
        </select>

        <label className="modal-label">Description</label>
        <textarea className="modal-textarea"
          placeholder="Additional notes..."
          onChange={e=>setForm({...form,description:e.target.value})}
        />

        <div className="modal-footer">
          <button className="btn-primary" onClick={submit}>
            Add Bill
          </button>

          <button className="btn-cancel" onClick={close}>
            Cancel
          </button>
        </div>

      </div>

    </div>
  );
}