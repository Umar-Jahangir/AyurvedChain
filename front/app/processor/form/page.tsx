"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Leaf,
  Calendar,
  Thermometer,
  Droplets,
  Warehouse,
  CheckCircle,
  Plus
} from "lucide-react";

const processingMethods = [
  "Drying",
  "Grinding",
  "Distillation",
  "Steam Distillation",
  "Cold Pressing",
  "Extraction",
  "Fermentation",
  "Crushing"
];

export default function RecordProcessingDetails() {
  const router = useRouter();
  const [batchId, setBatchId] = useState("");
  const [startDateTime, setStartDateTime] = useState("");
  const [methods, setMethods] = useState([{ method: "" }, { method: "" }]);
  const [temperature, setTemperature] = useState("");
  const [humidity, setHumidity] = useState("");
  const [warehouseId, setWarehouseId] = useState("");
  const [moistureContent, setMoistureContent] = useState("");
  const [foreignMaterial, setForeignMaterial] = useState("");

  const handleMethodChange = (index, value) => {
    const newMethods = [...methods];
    newMethods[index].method = value;
    setMethods(newMethods);
  };

  const addMethod = () => {
    setMethods([...methods, { method: "" }]);
  };

  const removeMethod = (index) => {
    if (methods.length > 1) {
      setMethods(methods.filter((_, i) => i !== index));
    }
  };

  const canSubmit = () => {
    return batchId && 
           startDateTime && 
           methods.some(m => m.method) && 
           temperature && 
           humidity && 
           warehouseId && 
           moistureContent && 
           foreignMaterial;
  };

  const handleSubmit = () => {
    if (!canSubmit()) return;

    const processingData = {
      batchId,
      startDateTime,
      methods: methods.filter(m => m.method),
      storageConditions: {
        temperature: parseFloat(temperature),
        humidity: parseFloat(humidity),
        warehouseId
      },
      timestamp: new Date().toISOString()
    };

    console.log("Processing data:", processingData);
    // Here you would typically save to your backend
    alert("Processing details recorded successfully!");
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
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Record Processing Details</h1>
          <p className="text-gray-600">Enter the details for the new processing stage</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8 space-y-8">
          {/* Basic Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Batch ID
              </label>
              <input
                type="text"
                value={batchId}
                onChange={(e) => setBatchId(e.target.value)}
                placeholder="e.g., BH-2024-001"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date/Time
              </label>
              <div className="relative">
                <input
                  type="datetime-local"
                  value={startDateTime}
                  onChange={(e) => setStartDateTime(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <Calendar className="absolute right-3 top-3 h-5 w-5 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Processing Methods */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Processing Methods</h2>
            <div className="space-y-4">
              {methods.map((method, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Method {index + 1} {index === 0 ? "(e.g. Drying)" : index === 1 ? "(e.g. Grinding)" : ""}
                    </label>
                    <div className="flex space-x-2">
                      <select
                        value={method.method}
                        onChange={(e) => handleMethodChange(index, e.target.value)}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      >
                        <option value="">Select method...</option>
                        {processingMethods.map((methodOption) => (
                          <option key={methodOption} value={methodOption}>
                            {methodOption}
                          </option>
                        ))}
                      </select>
                      {methods.length > 2 && (
                        <button
                          onClick={() => removeMethod(index)}
                          className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <button
                onClick={addMethod}
                className="flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium"
              >
                <Plus className="h-4 w-4" />
                <span>Add another method</span>
              </button>
            </div>
          </div>

          {/* Storage Conditions */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Storage Conditions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Temperature (°C)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.1"
                    value={temperature}
                    onChange={(e) => setTemperature(e.target.value)}
                    placeholder="e.g., 25"
                    className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <Thermometer className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Humidity (%)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="100"
                    value={humidity}
                    onChange={(e) => setHumidity(e.target.value)}
                    placeholder="e.g., 50"
                    className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <Droplets className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Warehouse ID
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={warehouseId}
                    onChange={(e) => setWarehouseId(e.target.value)}
                    placeholder="WH-A1-01"
                    className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <Warehouse className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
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
              onClick={handleSubmit}
              disabled={!canSubmit()}
              className={`flex-1 px-6 py-3 font-semibold rounded-lg transition-colors ${
                canSubmit() 
                  ? "bg-green-600 hover:bg-green-700 text-white" 
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Save Record
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}