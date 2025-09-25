"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Leaf,
  Building2,
  Package,
  Calendar,
  User,
  Weight,
  Factory
} from "lucide-react";

const laboratories = [
  { id: 1, name: "BioTest Labs", location: "Mumbai", certification: "ISO 17025" },
  { id: 2, name: "Ayurveda Research Institute", location: "Kerala", certification: "NABL Accredited" },
  { id: 3, name: "Herbal Quality Control Lab", location: "Pune", certification: "ISO 17025" },
  { id: 4, name: "PhytoAnalytics Lab", location: "Bangalore", certification: "NABL Accredited" },
  { id: 5, name: "Natural Products Testing", location: "Chennai", certification: "ISO 17025" }
];

export default function TransferBatch() {
  const router = useRouter();
  const [selectedLab, setSelectedLab] = useState("");
  
  // Sample batch data - in a real app, this would come from props or API
  const batchData = {
    batchId: "BCH-2024-001",
    productName: "Ashwagandha Root",
    quantity: "500 kg",
    supplier: "Organic Farms",
    harvestDate: "2024-01-15"
  };

  const canTransfer = () => {
    return selectedLab !== "";
  };

  const handleTransfer = () => {
    if (!canTransfer()) return;

    const selectedLabData = laboratories.find(lab => lab.id === parseInt(selectedLab));
    
    const transferData = {
      ...batchData,
      destinationLab: selectedLabData,
      transferDate: new Date().toISOString(),
      transferId: `TRF-${Date.now()}`
    };

    console.log("Transfer data:", transferData);
    // Here you would typically save to your backend
    alert(`Batch successfully transferred to ${selectedLabData?.name}!`);
    router.push("/processor/home");
  };

  const goBack = () => {
    router.push("/processor/home");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-4">
          <button 
            onClick={goBack} 
            className="flex items-center text-gray-600 hover:text-green-600 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-1" /> 
            Back
          </button>
          <div className="flex items-center space-x-2">
            <Leaf className="h-6 w-6 text-green-600" />
            <span className="text-lg font-bold text-gray-900">AyurChain</span>
          </div>
          <div className="w-10" />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 flex-1">
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">Transfer Batch</h1>

        <div className="bg-white rounded-xl shadow-sm p-8 space-y-8">
          {/* Select Destination Lab */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Select Destination Lab</h2>
            <div className="relative">
              <select
                value={selectedLab}
                onChange={(e) => setSelectedLab(e.target.value)}
                className="w-full px-4 py-4 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white text-gray-700"
              >
                <option value="">Select a laboratory...</option>
                {laboratories.map((lab) => (
                  <option key={lab.id} value={lab.id}>
                    {lab.name} - {lab.location} ({lab.certification})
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
                  const lab = laboratories.find(l => l.id === parseInt(selectedLab));
                  return (
                    <div className="flex items-center space-x-3">
                      <Building2 className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-medium text-green-900">{lab?.name}</p>
                        <p className="text-sm text-green-700">{lab?.location} • {lab?.certification}</p>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>

          {/* Confirm Batch Transfer */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Confirm Batch Transfer</h2>
            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Package className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">Batch ID</h3>
                    <p className="text-gray-600">{batchData.batchId}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Leaf className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">Product Name</h3>
                    <p className="text-gray-600">{batchData.productName}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Weight className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">Quantity</h3>
                    <p className="text-gray-600">{batchData.quantity}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Factory className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">Supplier</h3>
                    <p className="text-gray-600">{batchData.supplier}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <Calendar className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-1">Harvest Date</h3>
                    <p className="text-gray-600">{new Date(batchData.harvestDate).toLocaleDateString()}</p>
                  </div>
                </div>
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