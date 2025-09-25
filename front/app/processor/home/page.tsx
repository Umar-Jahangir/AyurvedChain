"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Leaf, FileText } from "lucide-react";

interface Batch {
  id: number;
  batchCode: string;
  speciesName: string;
  totalWeight: number;
  unit: string;
  status: "IN_PROGRESS" | "COMPLETED" | "DISPATCHED";
}

const API_BASE = "http://localhost:5000";

export default function BatchManagement() {
  const router = useRouter();
  const [batches, setBatches] = useState<Batch[]>([]);
  const [filter, setFilter] = useState<"All" | "IN_PROGRESS" | "COMPLETED" | "DISPATCHED">("All");
  const [loading, setLoading] = useState(true);
  const [processorId, setProcessorId] = useState<number | null>(null);

  // Fetch processorId from localStorage or /me
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setProcessorId(JSON.parse(storedUser).id);
    } else {
      const token = localStorage.getItem("token");
      if (!token) return router.push("/processor/login");
      fetch(`${API_BASE}/api/processor/me`, {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => {
          if (data.user) {
            setProcessorId(data.user.id);
            localStorage.setItem("user", JSON.stringify(data.user));
          } else router.push("/processor/login");
        })
        .catch(() => router.push("/processor/login"));
    }
  }, [router]);

  const fetchBatches = async () => {
    if (!processorId) return;
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      if (!token) return router.push("/processor/login");

      const res = await fetch(`${API_BASE}/api/processor/${processorId}/batches`, {
        headers: { "Authorization": `Bearer ${token}` }
      });

      if (res.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        router.push("/processor/login");
        return;
      }

      const data = await res.json();
      if (data.success) setBatches(data.batches);
      else alert("Failed to fetch batches: " + data.error);
    } catch (err) {
      console.error(err);
      alert("Error fetching batches");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (processorId) fetchBatches();
  }, [processorId]);

  const filteredBatches =
    filter === "All" ? batches : batches.filter(b => b.status === filter);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/processor/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center space-x-2">
          <Leaf className="h-6 w-6 text-green-600" />
          <span className="text-lg font-bold text-gray-900">AyurChain</span>
        </div>
        <div className="flex items-center space-x-4">
          <Button variant="outline" onClick={() => router.push("/processor/report")} className="flex items-center space-x-2">
            <FileText className="h-4 w-4" />
            <span>Reports</span>
          </Button>
          <Button variant="destructive" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </header>

      {/* Page Content */}
      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Batch Management</h1>
          <Button onClick={() => router.push("/processor/form")}>
            + Create New Batch
          </Button>
        </div>

        {/* Filters */}
        <div className="flex space-x-4 mb-4">
          {["All", "IN_PROGRESS", "COMPLETED", "DISPATCHED"].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-4 py-2 rounded-md ${
                filter === f ? "bg-green-600 text-white" : "bg-gray-200 text-gray-700"
              }`}
            >
              {f === "IN_PROGRESS" ? "In Progress" : f === "COMPLETED" ? "Completed" : f === "DISPATCHED" ? "Dispatched" : f}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3">Batch ID</th>
                <th className="p-3">Product</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="p-3 text-center text-gray-500">
                    Loading...
                  </td>
                </tr>
              ) : filteredBatches.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-3 text-center text-gray-500">
                    No batches found
                  </td>
                </tr>
              ) : (
                filteredBatches.map(batch => (
                  <tr key={batch.id} className="border-t">
                    <td className="p-3">{batch.batchCode}</td>
                    <td className="p-3">{batch.speciesName}</td>
                    <td className="p-3">{batch.totalWeight} {batch.unit}</td>
                    <td className="p-3">
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
                          batch.status === "COMPLETED"
                            ? "bg-green-100 text-green-700"
                            : batch.status === "IN_PROGRESS"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {batch.status === "IN_PROGRESS"
    ? "In Progress"
    : batch.status === "COMPLETED"
    ? "Completed"
    : "Dispatched"}
                      </span>
                    </td>
                    <td className="p-3">
                      {batch.status === "COMPLETED" && (
                        <Button
                          size="sm"
                          onClick={() => router.push(`/processor/transfer/${batch.id}`)}
                        >
                          Dispatch
                        </Button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}