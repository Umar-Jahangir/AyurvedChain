"use client";

import { useState, useEffect } from "react";
import { Leaf, LogOut, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";

export default function LaboratoryDetails() {
  const router = useRouter();
  const params = useParams();
  const { batchId } = params as { batchId: string };

  const [batchData, setBatchData] = useState<any>(null);
  const [provenanceTrail, setProvenanceTrail] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const statusMap: Record<string, string> = {
    AWAITING_PROCESSING: "Awaiting Processing",
    IN_PROGRESS: "In Progress",
    READY_FOR_DISPATCH: "Ready for Dispatch",
    DISPATCHED: "Dispatched",
    TESTING: "Testing",
    PASSED: "Passed",
    FAILED: "Failed",
    IN_MANUFACTURING: "In Manufacturing",
    COMPLETED: "Completed",
    RECALLED: "Recalled",
    RECEIVED: "Received",
    IN_PROGRESS_LAB: "Arrived for Testing",
    TESTED: "Tested"
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Received":
      case "Passed":
        return "bg-green-100 text-green-800";
      case "Arrived for Testing":
      case "Testing":
        return "bg-yellow-100 text-yellow-800";
      case "Tested":
        return "bg-yellow-100 text-red-800";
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

  useEffect(() => {
    const fetchBatch = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch(
          `http://localhost:5000/api/laboratory/batch/${batchId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const data = await res.json();
        if (res.ok && data.batch) {
          setBatchData(data.batch);

          // Build provenance trail
          const trail =
            data.batch.provenanceLogs?.map((log: any) => ({
              step: log.action,
              actor: log.actorUserId || "Unknown",
              timestamp: new Date(log.timestamp).toLocaleString(),
              details: JSON.stringify(log.details),
            })) || [];
          setProvenanceTrail(trail);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBatch();
  }, [batchId]);

  if (loading) return <div className="text-center mt-10">Loading batch details...</div>;
  if (!batchData) return <div className="text-center mt-10">Batch not found</div>;

  const batchStatus = statusMap[batchData.status] || batchData.status;
  const labStatus =
    batchData.labTests?.[0]?.status
      ? statusMap[batchData.labTests[0].status] || batchData.labTests[0].status
      : "Pending";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Link href="/laboratory/home">
              <ArrowLeft className="w-5 h-5 text-gray-600 hover:text-gray-800 cursor-pointer" />
            </Link>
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
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">{`Batch #${batchData.batchCode}`}</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Metadata Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Metadata</h2>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Batch ID</span>
                  <span className="font-medium">{batchData.batchCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Product</span>
                  <span className="font-medium">{batchData.speciesName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Quantity</span>
                  <span className="font-medium">{batchData.totalWeight} {batchData.unit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Created At</span>
                  <span className="font-medium">{new Date(batchData.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Batch Status</span>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(batchStatus)}`}>
                    {batchStatus}
                  </span>
                </div>
                {batchData.labTests?.[0] && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lab Test Status</span>
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(labStatus)}`}>
                      {labStatus}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Provenance Trail Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">Provenance Trail</h2>

              {/* Trail Header */}
              <div className="grid grid-cols-4 gap-4 pb-3 mb-4 border-b border-gray-200">
                <div className="text-sm font-medium text-gray-500">STEP</div>
                <div className="text-sm font-medium text-gray-500">ACTOR</div>
                <div className="text-sm font-medium text-gray-500">TIMESTAMP</div>
                <div className="text-sm font-medium text-gray-500">DETAILS</div>
              </div>

              {/* Trail Items */}
              <div className="space-y-4">
                {provenanceTrail.length > 0 ? (
                  provenanceTrail.map((item, index) => (
                    <div key={index} className="grid grid-cols-4 gap-4 py-3 border-b border-gray-100 last:border-b-0">
                      <div className="flex items-center">
                        <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-full mr-3">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                        <span className="font-medium text-gray-900">{item.step}</span>
                      </div>
                      <div className="text-gray-600">{item.actor}</div>
                      <div className="text-gray-600 text-sm">{item.timestamp}</div>
                      <div className="text-gray-600 text-sm">{item.details}</div>
                    </div>
                  ))
                ) : (
                  <div className="text-gray-500 text-sm">No provenance logs available</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}