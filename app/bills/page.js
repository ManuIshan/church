'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import BillCard from '@/components//bills/BillCard';
import AddBillModal from '@/components/bills/AddBillModal';
import EditBillModal from '@/components/bills/EditBillModal';
import SearchBar from '@/components/SearchBar';

export default function BillsPage() {

  const { bills, setBills } = useApp();

  const [showAdd, setShowAdd] = useState(false);
  const [editData, setEditData] = useState(null);
  const [search, setSearch] = useState('');

  // FILTER
  const filtered = bills.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase()) ||
    b.vendor?.toLowerCase().includes(search.toLowerCase())
  );

  // DELETE
  const deleteBill = (id) => {
    setBills(bills.filter(b => b.id !== id));
  };

  // STATS
  const total = bills.length;
  const pending = bills.filter(b => b.status === 'pending').length;
  const paid = bills.filter(b => b.status === 'paid').length;
  const amount = bills.reduce((a,b)=>a+Number(b.amount),0);

  return (
    <div className="container">

      <div className="page-header">
        <div>
          <h2>Bills Management</h2>
          <p>Track and manage church expenses</p>
        </div>

        <button className="btn" onClick={()=>setShowAdd(true)}>
          + Add Bill
        </button>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card"><p>Total Bills</p><h2>{total}</h2></div>
        <div className="stat-card"><p>Pending</p><h2>{pending}</h2></div>
        <div className="stat-card"><p>Paid</p><h2>{paid}</h2></div>
        <div className="stat-card"><p>Total Amount</p><h2>${amount}</h2></div>
      </div>

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search bills by title, vendor..."
      />

      <div className="section-card">
        <h4>All Bills</h4>

        {filtered.map(b => (
          <BillCard
            key={b.id}
            bill={b}
            onEdit={(bill)=>setEditData(bill)}
            onDelete={deleteBill}
          />
        ))}
      </div>

      {showAdd && <AddBillModal close={()=>setShowAdd(false)} />}
      {editData && (
        <EditBillModal
          data={editData}
          close={()=>setEditData(null)}
        />
      )}

    </div>
  );
}