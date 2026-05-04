"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function CreateCompany() {
  const router = useRouter();
  const [name, setName] = useState("");

  const createCompany = async () => {
    const user = await supabase.auth.getUser();

    if (!user.data.user) return;

    // 1. create company
    const { data: company } = await supabase
      .from("companies")
      .insert([{ name }])
      .select()
      .single();

    // 2. link user → company as admin
    await supabase.from("profiles").insert([
      {
        id: user.data.user.id,
        company_id: company.id,
        role: "admin",
      },
    ]);

    router.push("/dashboard");
  };

  return (
    <div className="p-6">
      <h1>Create Company</h1>

      <input
        placeholder="Company Name"
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={createCompany}>
        Create Company
      </button>
    </div>
  );
}