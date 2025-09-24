"use client";
import { useRouter } from "next/navigation";
import { Check, Home, Plus } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function CollectionSuccess() {
  const router = useRouter();
  const [collectionData, setCollectionData] = useState<any>(null);

  useEffect(() => {
    const stored = sessionStorage.getItem("confirmedCollection");
    if (stored) setCollectionData(JSON.parse(stored));
    else router.push("/farmer/home");
  }, [router]);

  if (!collectionData) return <div className="flex items-center justify-center h-screen">Loading...</div>;

  const handleBackToHome = () => router.push("/farmer/home");
  const handleRecordAnother = () => router.push("/farmer/record-harvest");

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <div className="w-24 h-24 bg-green-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="h-12 w-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Collection Recorded!</h1>
          <p className="text-gray-600 text-lg">
            Your collection of <strong>{collectionData.speciesName}</strong> has been successfully logged.
          </p>
          <p className="text-gray-500 mt-1">Batch ID: {collectionData.batchId}</p>
        </div>

        <div className="mb-10">
          <div className="w-80 h-48 mx-auto overflow-hidden flex items-center justify-center bg-white rounded-sm">
            <Image src="/images/success.jpg" alt="Success Illustration" width={320} height={250} className="object-contain" />
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleBackToHome}
            className="w-full flex items-center justify-center px-6 py-4 bg-green-600 text-white rounded-xl font-semibold text-lg hover:bg-green-700 transition-all hover:transform hover:-translate-y-0.5"
          >
            <Home className="h-5 w-5 mr-3" /> Back to Home
          </button>

          <button
            onClick={handleRecordAnother}
            className="w-full flex items-center justify-center px-6 py-4 bg-green-100 text-green-700 rounded-xl font-semibold text-lg hover:bg-green-200 transition-all"
          >
            <Plus className="h-5 w-5 mr-3" /> Record Another Collection
          </button>
        </div>
      </div>
    </div>
  );
}
