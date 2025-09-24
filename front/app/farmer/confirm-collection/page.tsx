"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  Check, 
  Edit,
  Calendar,
  User,
  MapPin,
  Leaf,
  Weight,
  Package,
  ArrowLeft
} from "lucide-react";

export default function ConfirmCollection() {
  const router = useRouter();
  const [collectionData, setCollectionData] = useState<any>(null);
  const [batchId, setBatchId] = useState<string>("");

  useEffect(() => {
    const storedData = sessionStorage.getItem("collectionData");
    if (storedData) {
      const parsed = JSON.parse(storedData);
      // Already flattened
      setCollectionData(parsed);
    } else {
      router.push("/farmer/record-harvest");
    }
  }, [router]);

  const handleEdit = () => router.push("/farmer/record-harvest");

  const handleConfirm = async () => {
    if (!collectionData) return;

    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("Please login");

      const res = await fetch("http://localhost:5000/api/collections", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json", 
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({
          speciesName: collectionData.speciesName,
          scientificName: collectionData.scientificName,
          quantity: collectionData.quantity,
          unit: collectionData.unit || "kg",
          latitude: collectionData.latitude,
          longitude: collectionData.longitude,
          timestamp: collectionData.timestamp,
          farmerId: collectionData.farmerId || null, // optional
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Failed to confirm collection");
      }

      const data = await res.json();
      const newBatchId = `BATCH-${data.collection?.id || Date.now()}`;
      setBatchId(newBatchId);

      sessionStorage.setItem(
        "confirmedCollection", 
        JSON.stringify({ ...collectionData, batchId: newBatchId })
      );

      router.push("/farmer/collection-success");
    } catch (err: any) {
      console.error(err);
      alert(`Error confirming collection: ${err.message}`);
    }
  };

  if (!collectionData) 
    return <div className="flex items-center justify-center h-screen">Loading...</div>;

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-4">
          <button onClick={() => router.back()} className="flex items-center text-gray-600 hover:text-green-600">
            <ArrowLeft className="h-5 w-5 mr-1" /> Back
          </button>
          <div className="flex items-center space-x-2">
            <Leaf className="h-6 w-6 text-green-600" />
            <span className="text-lg font-bold text-gray-900">AyurChain</span>
          </div>
          <div className="w-10" />
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">Confirm Collection</h1>

        <div className="bg-white rounded-2xl overflow-hidden space-y-4 p-6">
          <DetailCard icon={Package} title="Collection Batch" value={batchId || "Generating..."} />
          <DetailCard icon={User} title="Collector" value={collectionData.farmerId || "Unknown"} />
          <DetailCard icon={Calendar} title="Date" value={formatDate(collectionData.timestamp)} />
          <DetailCard icon={MapPin} title="Location" value={`${collectionData.latitude.toFixed(4)}, ${collectionData.longitude.toFixed(4)}`} />
          <DetailCard icon={Leaf} title="Material" value={collectionData.speciesName} />
          <DetailCard icon={Weight} title="Quantity" value={`${collectionData.quantity} ${collectionData.unit || "kg"}`} />
        </div>

        <div className="flex space-x-4 mt-6">
          <button onClick={handleEdit} className="flex-1 px-6 py-3 bg-red-100 text-red-700 rounded-lg font-semibold hover:bg-red-200 flex items-center justify-center">
            <Edit className="h-5 w-5 mr-2" /> Edit
          </button>
          <button onClick={handleConfirm} className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 flex items-center justify-center">
            <Check className="h-5 w-5 mr-2" /> Confirm
          </button>
        </div>
      </main>
    </div>
  );
}

function DetailCard({ icon: Icon, title, value }: { icon: any; title: string; value: string }) {
  return (
    <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-xl">
      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
        <Icon className="h-6 w-6 text-green-600" />
      </div>
      <div>
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <p className="text-gray-600">{value}</p>
      </div>
    </div>
  );
}
