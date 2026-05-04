"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="w-64 bg-black text-white p-4">
      <h2 className="text-xl font-bold mb-6">ERP System</h2>

      <nav className="flex flex-col gap-3">
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/dashboard/inventory">Inventory</Link>
        <Link href="/dashboard/hr">HR</Link>
        <Link href="/dashboard/finance">Finance</Link>
        <Link href="/dashboard/settings">Settings</Link>
      </nav>
    </div>
  );
}