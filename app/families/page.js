'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import FamilyCard from '@/components/family/FamilyCard';
import FamilyModal from '@/components/family/FamilyModal';

export default function FamiliesPage() {

  const { families, setFamilies } = useApp();

  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);

  const deleteFamily = (id) => {
    setFamilies(families.filter(f => f.id !== id));
  };

  return (
    <div className="container">

      <div className="page-header">
        <h2>Families</h2>

        <button className="btn" onClick={()=>setShowModal(true)}>
          + Add Family
        </button>
      </div>

      <div className="section-card">

        {families.map(f => (
          <FamilyCard
            key={f.id}  
            family={f}
            onEdit={(f)=>{ setEditData(f); setShowModal(true); }}
            onDelete={deleteFamily}
          />
        ))}

      </div>

      {showModal && (
        <FamilyModal
          data={editData}
          close={()=>{
            setShowModal(false);
            setEditData(null);
          }}
        />
      )}

    </div>
  );
}