'use client';

import { useRouter } from 'next/navigation';
import { FaEye, FaEdit, FaTrash } from 'react-icons/fa';

export default function FamilyCard({ family, onEdit, onDelete }) {

  const router = useRouter();

  return (
    <div className="family-card">

      <div>
        <h3>{family.name}</h3>
        <p>Head: {family.head}</p>
        <p>{family.address}</p>
        <p>{(family.members || []).length} Members</p>
      </div>

      <div className="actions">

        <button onClick={()=>router.push(`/families/${family.id}`)}>
          <FaEye/>
        </button>

        <button onClick={()=>onEdit(family)}>
          <FaEdit/>
        </button>

        <button onClick={()=>onDelete(family.id)}>
          <FaTrash/>
        </button>

      </div>

    </div>
  );
}