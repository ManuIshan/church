'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaChurch, FaHome, FaFileInvoice, FaReceipt, FaUsers } from 'react-icons/fa';

export default function Navbar() {

  const path = usePathname();

  const active = (p) => path === p ? 'tab active' : 'tab';

  return (
    <>
      {/* TOP HEADER */}
      <div className="topbar">
        <div className="logo">
          <FaChurch />
        </div>

        <div className="title">
          <h2>Church Management</h2>
          <span>Financial Records</span>
        </div>
      </div>

      {/* NAV TABS */}
      <div className="tabs">
       <Link href="/" className={active('/')}>
  <FaHome /> Dashboard
</Link>

<Link href="/bills" className={active('/bills')}>
  <FaFileInvoice /> Bills
</Link>

<Link href="/receipts" className={active('/receipts')}>
  <FaReceipt /> Receipts
</Link>

<Link href="/families" className={active('/families')}>
  <FaUsers /> Families
</Link>
      </div>
    </>
  );
}