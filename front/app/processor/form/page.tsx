"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Leaf,
  Calendar,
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

const API_BASE = "http://localhost:5000";

export default function RecordProcessingDetails() {
  const router = useRouter();

  // Processor ID
  const [processorId, setProcessorId] = useState<number | null>(null);

  // Form states
  const [batchId, setBatchId] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState("kg");
  const [startDateTime, setStartDateTime] = useState("");
  const [methods, setMethods] = useState([{ method: "", notes: "" }]);
  const [temperature, setTemperature] = useState("");
  const [humidity, setHumidity] = useState("");
  const [warehouseId, setWarehouseId] = useState("");
  const [moistureContent, setMoistureContent] = useState("");
  const [foreignMaterial, setForeignMaterial] = useState("");

  // Fetch processorId from localStorage or /me endpoint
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
          } else {
            router.push("/processor/login");
          }
        })
        .catch(() => router.push("/processor/login"));
    }
  }, [router]);

  // Method handlers
  const handleMethodChange = (index: number, key: "method" | "notes", value: string) => {
    const newMethods = [...methods];
    newMethods[index][key] = value;
    setMethods(newMethods);
  };

  const addMethod = () => setMethods([...methods, { method: "", notes: "" }]);
  const removeMethod = (index: number) => {
    if (methods.length > 1) setMethods(methods.filter((_, i) => i !== index));
  };

  // Form validation
  const canSubmit = () =>
    batchId &&
    product &&
    quantity &&
    startDateTime &&
    methods.some(m => m.method) &&
    temperature &&
    humidity &&
    warehouseId &&
    moistureContent &&
    foreignMaterial &&
    processorId !== null;

  // Submit handler
  const handleSubmit = async () => {
    if (!canSubmit() || processorId === null) return;

    const token = localStorage.getItem("token");
    if (!token) {
      alert("You are not logged in");
      return router.push("/processor/login");
    }

    const payload = {
      processorId,
      batchCode: batchId,
      product,
      quantity: parseFloat(quantity),
      unit,
      methods: methods
        .filter(m => m.method)
        .map(m => ({
          method: m.method,
          notes: m.notes,
          storage: {
            temperature: parseFloat(temperature),
            humidity: parseFloat(humidity),
            warehouseId,
            moistureContent: parseFloat(moistureContent),
            foreignMaterial: parseFloat(foreignMaterial)
          },
          startDate: startDateTime,
          endDate: startDateTime,
          params: {}
        }))
    };

    try {
      const res = await fetch(`${API_BASE}/api/processor/batch`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      // Check for 401 and redirect
      if (res.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        alert("Session expired. Please login again.");
        return router.push("/processor/login");
      }

      const data = await res.json();
      if (data.success) {
        alert("Processing details recorded successfully!");
        router.push("/processor/home");
      } else {
        alert("Error: " + data.error);
      }
    } catch (err) {
      console.error(err);
      alert("An unexpected error occurred.");
    }
  };


  const goBack = () => router.push("/processor/home");

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-4">
          <button onClick={goBack} className="flex items-center text-gray-600 hover:text-green-600 transition-colors">
            <ArrowLeft className="h-5 w-5 mr-1" /> Back
          </button>
          <div className="flex items-center space-x-2">
            <Leaf className="h-6 w-6 text-green-600" />
            <span className="text-lg font-bold text-gray-900">AyurChain</span>
          </div>
          <div className="w-10" />
        </div>
      </header>

      {/* Main form */}
      <main className="max-w-4xl mx-auto px-4 py-8 flex-1">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Record Processing Details</h1>
          <p className="text-gray-600">Enter the details for the new processing stage</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8 space-y-8">
          {/* Batch info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Batch ID</label>
              <input type="text" value={batchId} onChange={e => setBatchId(e.target.value)} placeholder="BH-2024-001"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Product Name</label>
              <input type="text" value={product} onChange={e => setProduct(e.target.value)} placeholder="Herb Name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Quantity ({unit})</label>
              <input type="number" value={quantity} onChange={e => setQuantity(e.target.value)} placeholder="10"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"/>
            </div>
          </div>

          {/* Start date */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Start Date/Time</label>
              <div className="relative">
                <input type="datetime-local" value={startDateTime} onChange={e => setStartDateTime(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"/>
                <Calendar className="absolute right-3 top-3 h-5 w-5 text-gray-400 pointer-events-none"/>
              </div>
            </div>
          </div>

          {/* Processing methods */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Processing Methods</h2>
            <div className="space-y-4">
              {methods.map((m, idx) => (
                <div key={idx} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Method {idx+1}</label>
                    <div className="flex space-x-2">
                      <select value={m.method} onChange={e => handleMethodChange(idx, "method", e.target.value)}
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                        <option value="">Select method...</option>
                        {processingMethods.map(pm => <option key={pm} value={pm}>{pm}</option>)}
                      </select>
                      {methods.length > 1 && (
                        <button onClick={() => removeMethod(idx)}
                          className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">✕</button>
                      )}
                    </div>
                    <input type="text" placeholder="Notes (optional)" value={m.notes}
                      onChange={e => handleMethodChange(idx, "notes", e.target.value)}
                      className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"/>
                  </div>
                </div>
              ))}
              <button onClick={addMethod} className="flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium mt-2">
                <Plus className="h-4 w-4"/> <span>Add another method</span>
              </button>
            </div>
          </div>

          {/* Storage conditions */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Storage Conditions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Temperature (°C)</label>
                <input type="number" step="0.1" value={temperature} onChange={e => setTemperature(e.target.value)}
                  placeholder="25" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Humidity (%)</label>
                <input type="number" step="0.1" min="0" max="100" value={humidity} onChange={e => setHumidity(e.target.value)}
                  placeholder="50" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Warehouse ID</label>
                <input type="text" value={warehouseId} onChange={e => setWarehouseId(e.target.value)}
                  placeholder="WH-A1-01" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"/>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Moisture Content (%)</label>
                <input type="number" step="0.1" value={moistureContent} onChange={e => setMoistureContent(e.target.value)}
                  placeholder="2.5" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"/>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Foreign Material (%)</label>
                <input type="number" step="0.1" value={foreignMaterial} onChange={e => setForeignMaterial(e.target.value)}
                  placeholder="0.1" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"/>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t">
            <button onClick={goBack} className="flex-1 sm:flex-none px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors">Cancel</button>
            <button onClick={handleSubmit} disabled={!canSubmit()}
              className={`flex-1 px-6 py-3 font-semibold rounded-lg transition-colors ${canSubmit() ? "bg-green-600 hover:bg-green-700 text-white" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}>
              Save Record
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}