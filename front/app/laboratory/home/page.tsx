"use client";

import { useState, useEffect } from "react";
import { Leaf, LogOut, Eye, Plus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LaboratoryHome() {
  const router = useRouter();
  const [batches, setBatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All");

  useEffect(() => {
    const fetchBatches = async () => {
      try {
        const token = localStorage.getItem("token"); 
        const res = await fetch("http://localhost:5000/api/laboratory/batches", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setBatches(data.batches || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBatches();
  }, []);

  const statusMap: Record<string, string> = {
    RECEIVED: "Received",
    IN_PROGRESS: "Arrived for Testing",
    TESTING: "Tested",
    PASSED: "Passed",
    FAILED: "Failed",
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Received":
        return "bg-green-100 text-green-800";
      case "Arrived for Testing":
        return "bg-red-100 text-yellow-800";
      case "Tested":
        return "bg-yellow-100 text-red-800";
      case "Passed":
        return "bg-green-100 text-green-800";
      case "Failed":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/laboratory/login");
  };

  const filteredBatches =
  activeTab === "All"
    ? batches
    : batches.filter((batch) => statusMap[batch.status] === activeTab);

  if (loading) return <div className="text-center mt-10">Loading batches...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Leaf className="w-6 h-6 text-green-500" />
            <span className="text-xl font-semibold text-gray-800">AyurChain</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Title and New Batch Button */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Assigned Batches</h1>
            <p className="text-gray-600 mt-1">
              Track and manage your assigned batches through the supply chain
            </p>
          </div>
          <Link href="/laboratory/form">
            <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              <Plus className="w-4 h-4" />
              Test Result
            </button>
          </Link>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8">
              {["All Batches", "Received", "Arrived for Testing", "Tested"].map((tab) => (
                <button
                  key={tab}
                  onClick={() =>
                    setActiveTab(tab === "All Batches" ? "All" : tab)
                  }
                  className={`py-2 px-1 text-sm font-medium ${
                    activeTab === (tab === "All Batches" ? "All" : tab)
                      ? "border-b-2 border-green-500 text-green-600"
                      : "border-b-2 border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab}
                  {tab === "All Batches" && (
                    <span className="ml-2 bg-green-100 text-green-800 py-0.5 px-2 rounded-full text-xs">
                      {batches.length}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>

      {/* Batch Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="grid grid-cols-7 gap-4 text-sm font-medium text-gray-500">
            <div>Batch ID</div>
            <div>Supplier</div>
            <div>Material</div>
            <div>Quantity</div>
            <div>Status</div>
            <div>Assigned Date</div>
            <div>Actions</div>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {filteredBatches.map((batch) => (
            <div key={batch.id} className="px-6 py-4 hover:bg-gray-50">
              <div className="grid grid-cols-7 gap-4 items-center">
                <div className="font-medium text-gray-900">{batch.id}</div>
                <div className="text-gray-600">{batch.supplier}</div>
                <div className="text-gray-600">{batch.material}</div>
                <div className="text-gray-600">{batch.quantity}</div>
                <div>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(batch.status)}`}>
                    {batch.status}
                  </span>
                </div>
                <div className="text-gray-600">{batch.assignedDate}</div>
                <div>
                  <Link href={`/laboratory/details/${batch.id}`}>
                    <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-green-600 hover:bg-green-50 rounded-md transition-colors">
                      <Eye className="w-4 h-4" />
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {filteredBatches.length === 0 && (
            <div className="px-6 py-8 text-center text-gray-500 text-sm">
              No batches found for "{activeTab}".
            </div>
          )}
        </div>
      </div>
      </main>
    </div>
  );
}
