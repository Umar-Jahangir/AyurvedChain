"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

interface Batch {
  id: string;
  species: string;
  weight: number;
  certificate: string;
}

const batches: Batch[] = [
  { id: "BTCH-2024-001", species: "Ashwagandha", weight: 500, certificate: "View" },
  { id: "BTCH-2024-002", species: "Turmeric", weight: 300, certificate: "View" },
  { id: "BTCH-2024-003", species: "Neem", weight: 400, certificate: "View" },
  { id: "BTCH-2024-004", species: "Tulsi", weight: 250, certificate: "View" },
  { id: "BTCH-2024-005", species: "Brahmi", weight: 350, certificate: "View" },
];

export default function RawPage() {
  const [selected, setSelected] = useState<string[]>([]);
  const router = useRouter();

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const totalWeight = batches
    .filter((b) => selected.includes(b.id))
    .reduce((sum, b) => sum + b.weight, 0);

  return (
    <div>
      <Navbar />
      <div className="max-w-5xl mx-auto mt-10 p-6 bg-gray-50 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-2">Select Raw Herb Batches</h1>
        <p className="text-gray-600 mb-6">
          Choose verified batches for your new product formulation.
        </p>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3">Select</th>
              <th className="p-3">Batch ID</th>
              <th className="p-3">Species</th>
              <th className="p-3">Net Weight</th>
              <th className="p-3">Lab Certificate</th>
            </tr>
          </thead>
          <tbody>
            {batches.map((batch) => (
              <tr key={batch.id} className="border-b">
                <td className="p-3">
                  <input
                    type="checkbox"
                    checked={selected.includes(batch.id)}
                    onChange={() => toggleSelect(batch.id)}
                  />
                </td>
                <td className="p-3">{batch.id}</td>
                <td className="p-3">{batch.species}</td>
                <td className="p-3">{batch.weight} kg</td>
                <td className="p-3 text-green-600 cursor-pointer">{batch.certificate}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-4 font-semibold">
          Total Quantity Selected: {totalWeight} kg
        </div>

        <button
          onClick={() => router.push("/manufacturer/define")}
          className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
        >
          Next: Define Product →
        </button>
      </div>
    </div>
  );
}
