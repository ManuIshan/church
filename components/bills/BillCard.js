'use client';

import { FaEdit, FaTrash } from 'react-icons/fa';

export default function BillCard({ bill, onEdit, onDelete }) {

  return (
    <div className="bill-card">

      <div className="bill-left">

        {/* TITLE + BADGE */}
        <div className="bill-title-row">
          <h4>{bill.title}</h4>

          <span className={`badge ${bill.status}`}>
            {bill.status}
          </span>
        </div>

        <p className="bill-vendor">
          {bill.vendor}
        </p>

        {/* META */}
        <div className="bill-meta">
          <span className={`badge ${bill.status}`}>
            {bill.status}
          </span>
          <span>Due: {bill.dueDate}</span>
        </div>

      </div>

      {/* RIGHT */}
      <div className="bill-right">

        <h3 className="bill-amount">
          ${bill.amount}
        </h3>

        <div className="bill-actions">
          <button onClick={() => onEdit(bill)}>
            <FaEdit />
          </button>

          <button onClick={() => onDelete(bill.id)}>
            <FaTrash />
          </button>
        </div>

      </div>

    </div>
  );
}