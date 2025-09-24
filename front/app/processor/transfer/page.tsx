"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const labs = [
  { id: "lab-1", name: "Lab A - Processing Center" },
  { id: "lab-2", name: "Lab B - Quality Control" },
  { id: "lab-3", name: "Lab C - Research Facility" },
];

export default function DispatchForm() {
  const [selectedLab, setSelectedLab] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDispatch = () => {
    if (!selectedLab) return alert("Select a lab");
    setLoading(true);
    setTimeout(() => {
      alert(`Batch dispatched to ${labs.find(l => l.id === selectedLab)?.name}`);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Dispatch Batch</h1>
      <div className="bg-white p-6 shadow rounded-lg space-y-4">
        <label className="block">
          <span className="text-gray-700">Select Destination Lab</span>
          <select
            className="mt-2 block w-full border rounded-md p-2"
            value={selectedLab}
            onChange={(e) => setSelectedLab(e.target.value)}
          >
            <option value="">-- Select a Lab --</option>
            {labs.map((lab) => (
              <option key={lab.id} value={lab.id}>
                {lab.name}
              </option>
            ))}
          </select>
        </label>

        <div className="flex justify-end space-x-3 pt-4">
          <Button variant="outline">Cancel</Button>
          <Button onClick={handleDispatch} disabled={loading || !selectedLab}>
            {loading ? "Dispatching..." : "Dispatch"}
          </Button>
        </div>
      </div>
    </div>
  );
}
