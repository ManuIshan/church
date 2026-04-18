'use client';

import Link from 'next/link';
import { useApp } from '@/context/AppContext';

export default function Home() {

  const { bills, receipts } = useApp();

  const totalReceipts = receipts.reduce((a,b)=>a+Number(b.amount),0);
  const totalBills = bills.reduce((a,b)=>a+Number(b.amount),0);
  const pending = bills.filter(b=>b.status==='pending').length;

  return (
    <div className="container">

      <div className="dashboard-grid">

        <div className="stat-card">
          <div className="stat-head">
            <span>Total Receipts</span>
          </div>
          <div className="stat-value">${totalReceipts}</div>
          <div className="stat-sub">{receipts.length} total receipts</div>
        </div>

        <div className="stat-card">
          <div className="stat-head">
            <span>Total Bills</span>
          </div>
          <div className="stat-value">${totalBills}</div>
          <div className="stat-sub">{bills.length} total bills</div>
        </div>

        <div className="stat-card">
          <div className="stat-head">
            <span>Net Balance</span>
          </div>
          <div className="stat-value" style={{color:'#16a34a'}}>
            ${totalReceipts - totalBills}
          </div>
          <div className="stat-sub">Surplus</div>
        </div>

        <div className="stat-card">
          <div className="stat-head">
            <span>Pending Bills</span>
          </div>
          <div className="stat-value">{pending}</div>
          <div className="stat-sub">All up to date</div>
        </div>

      </div>

      <div className="dashboard-sections">

        {}
        <div className="section-card">

          <div className="section-header">
            <h4>Recent Bills</h4>
            <Link href="/bills" className="view-link">View all</Link>
          </div>

          {bills.slice(0,2).map(b => (
            <div key={b.id} className="inner-card">

              <div className="item-row">
                <div>
                  <strong>{b.title}</strong>
                  <div className="meta">{b.vendor}</div>

                  <div className="meta">
                    <span className={`badge ${b.status}`}>
                      {b.status}
                    </span>
                    Due: {b.dueDate}
                  </div>
                </div>

                <div className="amount">${b.amount}</div>
              </div>

            </div>
          ))}

        </div>

        {/* RECENT RECEIPTS */}
        <div className="section-card">

          <div className="section-header">
            <h4>Recent Receipts</h4>
            <Link href="/receipts" className="view-link">View all</Link>
          </div>

          {receipts.slice(0,2).map(r => (
            <div key={r.id} className="inner-card">

              <div className="item-row">
                <div>
                  <strong>{r.title}</strong>
                  <div className="meta">{r.payer}</div>

                  <div className="meta">
                    <span className="badge" style={{background:'#dbeafe',color:'#1e40af'}}>
                      {r.method}
                    </span>
                    {r.date}
                  </div>
                </div>

                <div className="amount" style={{color:'#16a34a'}}>
                  ${r.amount}
                </div>
              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}