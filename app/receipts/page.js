'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import ReceiptCard from '@/components/receipt/ReceiptCard';
import AddReceiptModal from '@/components/receipt/AddReceiptModal';
import EditReceiptModal from '@/components/receipt/EditReceiptModal';
import SearchBar from '@/components/SearchBar';

export default function ReceiptsPage() {

  const { receipts, setReceipts } = useApp();

  const [showAdd, setShowAdd] = useState(false);
  const [editData, setEditData] = useState(null);
  const [search, setSearch] = useState('');

  const filtered = receipts.filter(r =>
    r.title.toLowerCase().includes(search.toLowerCase()) ||
    r.payer.toLowerCase().includes(search.toLowerCase())
  );

  const deleteReceipt = (id) => {
    setReceipts(receipts.filter(r => r.id !== id));
  };

  const total = receipts.length;
  const totalIncome = receipts.reduce((a,b)=>a+Number(b.amount),0);
  const avg = total ? (totalIncome / total).toFixed(2) : 0;

  return (
    <div className="container">

      <div className="page-header">
        <div>
          <h2>Receipts Management</h2>
          <p>Track and manage church income</p>
        </div>

        <button className="btn" onClick={()=>setShowAdd(true)}>
          + Add Receipt
        </button>
      </div>

      <div className="dashboard-grid">
        <div className="stat-card"><p>Total Receipts</p><h2>{total}</h2></div>
        <div className="stat-card"><p>Total Income</p><h2 style={{color:'#16a34a'}}>${totalIncome}</h2></div>
        <div className="stat-card"><p>Average Receipt</p><h2>${avg}</h2></div>
        <div className="stat-card"><p>Categories</p><h2>2</h2></div>
      </div>

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search receipts by title, payer, or category..."
      />

      <div className="section-card">
        <h4>All Receipts</h4>

        {filtered.map(r => (
          <ReceiptCard
            key={r.id}
            receipt={r}
            onEdit={setEditData}
            onDelete={deleteReceipt}
          />
        ))}
      </div>

      {showAdd && <AddReceiptModal close={()=>setShowAdd(false)} />}
      {editData && <EditReceiptModal data={editData} close={()=>setEditData(null)} />}

    </div>
  );
}