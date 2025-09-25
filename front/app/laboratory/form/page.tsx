"use client";

import { useState } from "react";
import { Leaf, Upload, ArrowLeft, LogOut } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LaboratoryForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    batchId: "",
    material: "",
    labName: "",
    testDate: "",
    moisture: "",
    pesticideResidue: "",
    testStatus: "",
    lead: "",
    arsenic: "",
    cadmium: "",
    mercury: "",
    heavyMetalsStatus: "",
    dnaBarcode: "",
    dnaStatus: "",
    certificate: null as File | null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setFormData(prev => ({ ...prev, certificate: file }));
  };

  const handleSubmit = async () => {
    if (!formData.batchId) return alert("Please enter Batch ID");

    setIsSubmitting(true);

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`/api/laboratory/batch/${formData.batchId}/results`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          testDate: formData.testDate,
          moisture: formData.moisture,
          pesticideResidue: formData.pesticideResidue,
          testStatus: formData.testStatus,
          heavyMetals: {
            lead: formData.lead,
            arsenic: formData.arsenic,
            cadmium: formData.cadmium,
            mercury: formData.mercury,
            status: formData.heavyMetalsStatus
          },
          dnaBarcode: formData.dnaBarcode,
          dnaStatus: formData.dnaStatus,
        }),
      });

      if (!res.ok) throw new Error("Failed to submit results");
      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
        router.push("/laboratory/home");
      }, 2000);
    } catch (err) {
      console.error(err);
      alert("Error submitting results");
    } finally {
      setIsSubmitting(false);
    }
  };


  const handleLogout = () => {
    router.push("/laboratory/login");
  };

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

      {/* Success Overlay */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Success!</h3>
            <p className="text-gray-600 mb-4">
              Results submitted to blockchain successfully
            </p>
            <p className="text-sm text-gray-500">Redirecting to home page...</p>
          </div>
        </div>
      )}

      {/* Main Form */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-8">Enter Lab Results</h1>

        <div className="space-y-8">
          {/* Batch Info + Test Results */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Batch Info */}
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Batch Information
              </h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Batch ID"
                  value={formData.batchId}
                  onChange={e => handleInputChange("batchId", e.target.value)}
                  className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="text"
                  placeholder="Material"
                  value={formData.material}
                  onChange={e => handleInputChange("material", e.target.value)}
                  className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="text"
                  placeholder="Lab Name"
                  value={formData.labName}
                  onChange={e => handleInputChange("labName", e.target.value)}
                  className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="date"
                  value={formData.testDate}
                  onChange={e => handleInputChange("testDate", e.target.value)}
                  className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>

            {/* Test Results */}
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Test Results
              </h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Moisture %"
                  value={formData.moisture}
                  onChange={e => handleInputChange("moisture", e.target.value)}
                  className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="text"
                  placeholder="Pesticide Residue (PPM)"
                  value={formData.pesticideResidue}
                  onChange={e => handleInputChange("pesticideResidue", e.target.value)}
                  className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-green-500"
                />

                <div>
                  <span className="text-sm font-medium text-gray-700">Status</span>
                  <div className="flex gap-4 mt-1">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="testStatus"
                        value="Pass"
                        checked={formData.testStatus === "Pass"}
                        onChange={e => handleInputChange("testStatus", e.target.value)}
                      />
                      <span className="ml-2">Pass</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="testStatus"
                        value="Fail"
                        checked={formData.testStatus === "Fail"}
                        onChange={e => handleInputChange("testStatus", e.target.value)}
                      />
                      <span className="ml-2">Fail</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Heavy Metals */}
          <div className="bg-white p-6 rounded-lg border">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Heavy Metals
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              {["lead", "arsenic", "cadmium", "mercury"].map(metal => (
                <input
                  key={metal}
                  type="text"
                  placeholder={`${metal[0].toUpperCase() + metal.slice(1)} (PPM)`}
                  value={formData[metal as keyof typeof formData] as string}
                  onChange={e => handleInputChange(metal, e.target.value)}
                  className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-green-500"
                />
              ))}
            </div>
            <div className="flex gap-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="heavyMetalsStatus"
                  value="Pass"
                  checked={formData.heavyMetalsStatus === "Pass"}
                  onChange={e => handleInputChange("heavyMetalsStatus", e.target.value)}
                />
                <span className="ml-2">Pass</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="heavyMetalsStatus"
                  value="Fail"
                  checked={formData.heavyMetalsStatus === "Fail"}
                  onChange={e => handleInputChange("heavyMetalsStatus", e.target.value)}
                />
                <span className="ml-2">Fail</span>
              </label>
            </div>
          </div>

          {/* DNA Barcode */}
          <div className="bg-white p-6 rounded-lg border">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              DNA Barcode Test
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
              <input
                type="text"
                placeholder="DNA Barcode Result"
                value={formData.dnaBarcode}
                onChange={e => handleInputChange("dnaBarcode", e.target.value)}
                className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-green-500"
              />

              <div className="relative border-2 border-dashed border-gray-300 rounded-md p-6 text-center">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <Upload className="mx-auto w-6 h-6 text-gray-400 mb-2" />
                <p className="text-sm text-gray-600">
                  {formData.certificate ? formData.certificate.name : "Upload Lab Certificate (PDF)"}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  name="dnaStatus"
                  value="Pass"
                  checked={formData.dnaStatus === "Pass"}
                  onChange={e => handleInputChange("dnaStatus", e.target.value)}
                />
                <span className="ml-2">Pass</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name="dnaStatus"
                  value="Fail"
                  checked={formData.dnaStatus === "Fail"}
                  onChange={e => handleInputChange("dnaStatus", e.target.value)}
                />
                <span className="ml-2">Fail</span>
              </label>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
          >
            {isSubmitting ? "Submitting..." : "Submit Results to Blockchain"}
          </button>
        </div>
      </main>
    </div>
  );
}
