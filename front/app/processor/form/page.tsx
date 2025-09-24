"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function CreateBatchForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    batchId: "",
    species: "",
    weight: "",
    method: "",
    storage: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Batch ${form.batchId} created successfully!`);
    router.push("/processor/home");
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Create New Batch</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 shadow rounded-lg">
        <Input name="batchId" placeholder="Batch ID" value={form.batchId} onChange={handleChange} />
        <Input name="species" placeholder="Species Name" value={form.species} onChange={handleChange} />
        <Input name="weight" placeholder="Weight (kg)" value={form.weight} onChange={handleChange} />
        <Input name="method" placeholder="Processing Method" value={form.method} onChange={handleChange} />
        <Input name="storage" placeholder="Storage Conditions" value={form.storage} onChange={handleChange} />

        <div className="flex justify-end space-x-4">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button type="submit">Save Batch</Button>
        </div>
      </form>
    </div>
  );
}
