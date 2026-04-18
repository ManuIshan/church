'use client';

import { FaEdit, FaTrash } from 'react-icons/fa';

export default function ReceiptCard({ receipt, onEdit, onDelete }) {

  return (
    <div className="receipt-card">

      <div>
        <div className="receipt-title">
          <h4>{receipt.title}</h4>
          <span className="badge blue">{receipt.method}</span>
        </div>

        <p className="receipt-meta">
          Payer: {receipt.payer} • Category: {receipt.category} • Date: {receipt.date}
        </p>

        <p className="receipt-desc">{receipt.description}</p>
      </div>

      <div className="receipt-right">
        <h3 className="green">${receipt.amount}</h3>

        <div className="actions">
          <button onClick={()=>onEdit(receipt)}><FaEdit/></button>
          <button onClick={()=>onDelete(receipt.id)}><FaTrash/></button>
        </div>
      </div>

    </div>
  );
}