"use client";

import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

export default function DefinePage() {
  const router = useRouter();

  return (
    <div>
      <Navbar />
      <div className="max-w-3xl mx-auto mt-10 p-6 bg-gray-50 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-2">Final Product Details</h1>
        <p className="text-gray-600 mb-6">
          Enter the unique details of the final consumer product. The system
          will validate if raw material quantity is sufficient.
        </p>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="e.g., Ashwagandha Capsules"
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            placeholder="e.g., FORM-ASH-001"
            className="w-full border p-2 rounded"
          />
          <div className="flex space-x-4">
            <input type="date" className="w-1/2 border p-2 rounded" />
            <input type="date" className="w-1/2 border p-2 rounded" />
          </div>
          <input
            type="number"
            placeholder="e.g., 10000"
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            placeholder="e.g., European Union"
            className="w-full border p-2 rounded"
          />

          <button
            type="button"
            onClick={() => router.push("/manufacturer/confirm")}
            className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
          >
            Next: Review & Generate →
          </button>
        </form>
      </div>
    </div>
  );
}
