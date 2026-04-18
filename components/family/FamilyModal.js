'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';

export default function FamilyModal({ data, close }) {

  const { families, setFamilies } = useApp();

  const [form, setForm] = useState({
    name: data?.name || '',
    head: data?.head || '',
    address: data?.address || '',
    phone: data?.phone || '',
    email: data?.email || '',
    members: Array.isArray(data?.members) ? data.members : []
  });

  const [member, setMember] = useState({
    name:'', relation:'', dob:'', phone:'', email:''
  });

  // ADD MEMBER
  const addMember = () => {
    if (!member.name.trim()) return;

    setForm(prev => ({
      ...prev,
      members: [...prev.members, { ...member }]
    }));

    setMember({
      name:'', relation:'', dob:'', phone:'', email:''
    });
  };

  const submit = () => {

    if (data) {
      setFamilies(prev =>
        prev.map(f =>
          f.id === data.id
            ? {
                ...f,
                ...form,
                members: form.members || []
              }
            : f
        )
      );
    } else {
      // ADD NEW
      setFamilies(prev => [
        ...prev,
        {
          ...form,
          id: Date.now(),
          members: form.members || [],
          payments: []
        }
      ]);
    }

    close();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">

        <span className="modal-close" onClick={close}>×</span>

        <h3>{data ? 'Edit Family' : 'Add Family'}</h3>

        {/* FAMILY */}
        <div className="modal-grid">

          <input className="modal-input" placeholder="Family Name"
            value={form.name}
            onChange={e=>setForm({...form,name:e.target.value})}
          />

          <input className="modal-input" placeholder="Head"
            value={form.head}
            onChange={e=>setForm({...form,head:e.target.value})}
          />

          <input className="modal-input full" placeholder="Address"
            value={form.address}
            onChange={e=>setForm({...form,address:e.target.value})}
          />

          <input className="modal-input" placeholder="Phone"
            value={form.phone}
            onChange={e=>setForm({...form,phone:e.target.value})}
          />

          <input className="modal-input" placeholder="Email"
            value={form.email}
            onChange={e=>setForm({...form,email:e.target.value})}
          />

        </div>

        {/* MEMBERS */}
        <h4>Members</h4>

        {(form.members || []).map((m,i)=>(
          <div key={i} className="member-card">
            {m.name} ({m.relation || '-'})
          </div>
        ))}

        {/* MEMBER INPUT */}
        <div className="modal-grid">

          <input className="modal-input" placeholder="Member Name"
            value={member.name}
            onChange={e=>setMember({...member,name:e.target.value})}
          />

          <input className="modal-input" placeholder="Relation"
            value={member.relation}
            onChange={e=>setMember({...member,relation:e.target.value})}
          />

          <input className="modal-input" placeholder="DOB"
            value={member.dob}
            onChange={e=>setMember({...member,dob:e.target.value})}
          />

          <input className="modal-input" placeholder="Phone"
            value={member.phone}
            onChange={e=>setMember({...member,phone:e.target.value})}
          />

          <input className="modal-input full" placeholder="Email"
            value={member.email}
            onChange={e=>setMember({...member,email:e.target.value})}
          />

        </div>

        <button className="btn-light" onClick={addMember}>
          + Add Member
        </button>

        {/* ACTIONS */}
        <div className="modal-footer">
          <button className="btn-primary" onClick={submit}>
            {data ? 'Update' : 'Add'} Family
          </button>

          <button className="btn-cancel" onClick={close}>
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}