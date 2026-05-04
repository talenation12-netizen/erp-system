"use client";

import { supabase } from "@/lib/supabaseClient";
import { useEffect, useState } from "react";

export default function Topbar() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
    };

    loadUser();
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/signup";
  };

  return (
    <div className="h-14 bg-white border-b flex items-center justify-between px-6">
      <div>
        <span className="font-semibold">Dashboard</span>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-600">
          {user?.email}
        </span>

        <button onClick={logout} className="text-red-500">
          Logout
        </button>
      </div>
    </div>
  );
}