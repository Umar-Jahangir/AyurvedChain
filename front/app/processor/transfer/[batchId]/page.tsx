"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { 
  ArrowLeft, 
  Leaf,
  Building2,
  Package,
  Calendar,
  Weight,
  Factory
} from "lucide-react";

const API_BASE = "http://localhost:5000";

export default function TransferBatch() {
  const router = useRouter();
  const params = useParams();
  const batchId = params?.batchId;

  const [batchData, setBatchData] = useState<any>(null);
  const [labs, setLabs] = useState<any[]>([]);
  const [selectedLab, setSelectedLab] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch batch info
  useEffect(() => {
    if (!batchId) return;
    const token = localStorage.getItem("token");
    if (!token) return router.push("/processor/login");

    setLoading(true);
    fetch(`${API_BASE}/api/processor/batch/${batchId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) setBatchData(data.batch);
        else setError(data.error || "Failed to fetch batch");
      })
      .catch(() => setError("Network error fetching batch"))
      .finally(() => setLoading(false));
  }, [batchId, router]);

  // Fetch labs
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;
    fetch(`${API_BASE}/api/laboratory/labs`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => setLabs(data.labs || []))
      .catch(err => console.error(err));
  }, []);

  const canTransfer = () => selectedLab !== "";

  const handleTransfer = async () => {
    if (!canTransfer()) return;

    const token = localStorage.getItem("token");
    if (!token) return router.push("/processor/login");

    try {
      const res = await fetch(`${API_BASE}/api/processor/batch/${batchId}/dispatch`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ labId: parseInt(selectedLab) }),
      });
      const data = await res.json();

      if (data.success) {
        alert(`Batch dispatched to ${labs.find(l => l.id === parseInt(selectedLab))?.name}!`);
        router.push("/processor/home");
      } else {
        alert("Error: " + data.error);
      }
    } catch {
      alert("Dispatch failed");
    }
  };

  const goBack = () => router.push("/processor/home");

  if (loading) return <p className="text-center mt-10">Loading batch...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;
  if (!batchData) return <p className="text-center mt-10">Batch not found</p>;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-4">
          <button 
            onClick={goBack} 
            className="flex items-center text-gray-600 hover:text-green-600 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-1" /> Back
          </button>
          <div className="flex items-center space-x-2">
            <Leaf className="h-6 w-6 text-green-600" />
            <span className="text-lg font-bold text-gray-900">AyurChain</span>
          </div>
          <div className="w-10" />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 flex-1">
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">Transfer Batch</h1>

        <div className="bg-white rounded-xl shadow-sm p-8 space-y-8">
          {/* Lab Selection */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Select Destination Lab</h2>
            <div className="relative">
              <select
                value={selectedLab}
                onChange={(e) => setSelectedLab(e.target.value)}
                className="w-full px-4 py-4 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white text-gray-700"
              >
                <option value="">Select a laboratory...</option>
                {labs.map((lab) => (
                  <option key={lab.id} value={lab.id}>
                    {lab.name} - {lab.address} ({lab.licenseNumber})
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            {selectedLab && (
              <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                {(() => {
                  const lab = labs.find(l => l.id === parseInt(selectedLab));
                  return (
                    <div className="flex items-center space-x-3">
                      <Building2 className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-medium text-green-900">{lab?.name}</p>
                        <p className="text-sm text-green-700">{lab?.address} • {lab?.licenseNumber}</p>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>

          {/* Confirm Batch */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Confirm Batch Transfer</h2>
            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InfoRow icon={Package} label="Batch ID" value={batchData.batchCode} />
                <InfoRow icon={Leaf} label="Product Name" value={batchData.speciesName} />
                <InfoRow icon={Weight} label="Quantity" value={`${batchData.totalWeight} ${batchData.unit}`} />
                <InfoRow icon={Factory} label="Supplier" value={batchData.supplierName || batchData.supplier || "N/A"} />
                <InfoRow icon={Calendar} label="Harvest Date" value={new Date(batchData.harvestDate).toLocaleDateString()} />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t">
            <button
              onClick={goBack}
              className="flex-1 sm:flex-none px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleTransfer}
              disabled={!canTransfer()}
              className={`flex-1 px-6 py-3 font-semibold rounded-lg transition-colors ${
                canTransfer() 
                  ? "bg-green-600 hover:bg-green-700 text-white" 
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Transfer Batch
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }: any) {
  return (
    <div className="flex items-start space-x-3">
      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
        <Icon className="h-5 w-5 text-gray-600" />
      </div>
      <div>
        <h3 className="font-medium text-gray-900 mb-1">{label}</h3>
        <p className="text-gray-600">{value}</p>
      </div>
    </div>
  );
}