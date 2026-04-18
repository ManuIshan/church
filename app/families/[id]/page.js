'use client';

import { useParams, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';

export default function FamilyDetails() {

  const { id } = useParams();
  const router = useRouter();
  const { families } = useApp();

  const family = families.find(f => String(f.id) === String(id));

  if (!family) return <p>Loading...</p>;

  return (
    <div className="container">

      <button className="btn" onClick={()=>router.back()}>
        ← Back
      </button>

      <h2>{family.name}</h2>

      {/* INFO */}
      <div className="section-card">
        <p>Head: {family.head}</p>
        <p>{family.address}</p>
        <p>{family.phone}</p>
        <p>{family.email}</p>
      </div>

      {/* MEMBERS */}
      <div className="section-card">
        <h4>Members ({(family.members || []).length})</h4>

        {(family.members || []).map((m,i)=>(
          <div key={i} className="member-card">
            {m.name} ({m.relation || '-'})
          </div>
        ))}

      </div>

    </div>
  );
}