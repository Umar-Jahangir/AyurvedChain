"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Leaf } from "lucide-react"; // icons

const roles = [
  { id: "farmer", name: "Farmer", image: "/images/farmer.jpg" },
  { id: "processor", name: "Processor", image: "/images/processor.jpeg" },
  { id: "lab", name: "Laboratory", image: "/images/lab.jpeg" },
  { id: "manufacturer", name: "Manufacturer", image: "/images/manufacturer.jpg" },
  { id: "board", name: "Regulatory Board", image: "/images/board.jpg" },
];

export default function RoleSelection() {
  const [selected, setSelected] = useState<string | null>(null);
  const router = useRouter();

  const handleContinue = () => {
    if (!selected) return;

    if (selected === "farmer") {
      router.push("/farmer/signup");
    } else if (selected === "processor") {
      router.push("/processor/signup");
    } else if (selected === "manufacturer") {
      router.push("/manufacturer/signup");
    } else if (selected === "lab") {
    router.push("/laboratory/signup"); // 👈 this goes to app/page.tsx
    } else {
      router.push(`/signup/${selected}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Left Section: Back Button */}
            <button
              onClick={() => router.back()}
              className="flex items-center text-gray-600 hover:text-green-600 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-1" />
              Back
            </button>

            {/* Center: Brand */}
            <div className="flex items-center space-x-2">
              <Leaf className="h-6 w-6 text-green-600" />
              <span className="text-lg font-bold text-gray-900">AyurChain</span>
            </div>

            <div className="w-10" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center flex-grow p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-8">
          Select Your Role
        </h1>

        {/* Role Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
          {roles.map((role) => (
            <div
              key={role.id}
              onClick={() => setSelected(role.id)}
              className={`cursor-pointer border rounded-2xl shadow-sm hover:shadow-md transition-all p-4 flex flex-col items-center 
                ${selected === role.id ? "border-green-600 ring-2 ring-green-500" : "border-gray-200"}`}
            >
              <img
                src={role.image}
                alt={role.name}
                className="we-full h-32 object-cover rounded-xl mb-4"
              />
              <p className="font-semibold text-gray-800">{role.name}</p>
            </div>
          ))}
        </div>

        {/* Continue Button */}
        <button
          onClick={handleContinue}
          disabled={!selected}
          className={`px-6 py-3 rounded-lg text-white font-medium transition 
            ${selected ? "bg-green-600 hover:bg-green-700" : "bg-gray-400 cursor-not-allowed"}`}
        >
          Continue
        </button>
      </main>
    </div>
  );
}
