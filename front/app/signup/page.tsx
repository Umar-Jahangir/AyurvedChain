"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Leaf, Sprout, Factory, FlaskConical, Package, ChevronRight } from "lucide-react";

const roles = [
  { 
    id: "farmer", 
    name: "Farmer", 
    image: "/images/farmer.jpg",
    icon: Sprout,
    description: "Cultivate and harvest medicinal herbs",
    color: "from-green-400 to-emerald-500"
  },
  { 
    id: "processor", 
    name: "Processor", 
    image: "/images/processor.jpeg",
    icon: Package,
    description: "Process and prepare raw materials",
    color: "from-blue-400 to-cyan-500"
  },
  { 
    id: "lab", 
    name: "Laboratory", 
    image: "/images/lab.jpeg",
    icon: FlaskConical,
    description: "Test and verify quality standards",
    color: "from-purple-400 to-violet-500"
  },
  { 
    id: "manufacturer", 
    name: "Manufacturer", 
    image: "/images/manufacturer.jpg",
    icon: Factory,
    description: "Create finished Ayurvedic products",
    color: "from-orange-400 to-red-500"
  },
  // { id: "board", name: "Regulatory Board", image: "/images/board.jpg" },
];

export default function RoleSelection() {
  const [selected, setSelected] = useState<string | null>(null);
  const [hoveredRole, setHoveredRole] = useState<string | null>(null);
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
      router.push("/laboratory/signup");
    } else {
      router.push(`/signup/${selected}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Left Section: Back Button */}
            <button
              onClick={() => router.back()}
              className="flex items-center text-gray-600 hover:text-green-600 transition-all duration-200 hover:bg-green-50 px-3 py-2 rounded-lg group"
            >
              <ArrowLeft className="h-5 w-5 mr-1 group-hover:-translate-x-1 transition-transform" />
              Back
            </button>

            {/* Center: Brand */}
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-full p-2">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                AyurChain
              </span>
            </div>

            <div className="w-16" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center flex-grow p-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-block bg-gradient-to-r from-green-100 to-emerald-100 rounded-full px-6 py-2 mb-4">
            <span className="text-green-700 font-medium text-sm">Join the Supply Chain</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
            Select Your Role
          </h1>
          <p className="text-gray-600 text-lg max-w-md mx-auto">
            Choose your position in the Ayurvedic supply chain to get started with secure, traceable operations
          </p>
        </div>

        {/* Role Grid */}
        <div className="max-w-6xl mx-auto mb-12">
          {/* Single row - 4 items */}
          <div className="flex flex-wrap justify-center gap-6">
            {roles.slice(0, 4).map((role) => {
              const IconComponent = role.icon;
              const isSelected = selected === role.id;
              const isHovered = hoveredRole === role.id;
              
              return (
                <div
                  key={role.id}
                  onClick={() => setSelected(role.id)}
                  onMouseEnter={() => setHoveredRole(role.id)}
                  onMouseLeave={() => setHoveredRole(null)}
                  className={`cursor-pointer relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 w-64 h-72 group
                    ${isSelected ? "ring-4 ring-green-500 ring-offset-2" : ""}`}
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <img
                      src={role.image}
                      alt={role.name}
                      className={`w-full h-full object-cover transition-all duration-300 ${
                        isHovered ? "scale-110" : "scale-100"
                      }`}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${role.color} opacity-60 group-hover:opacity-70 transition-opacity`} />
                  </div>

                  {/* Content Overlay */}
                  <div className="relative h-full flex flex-col justify-between p-6 text-white">
                    {/* Top Icon */}
                    <div className={`self-end transform transition-all duration-300 ${isHovered ? "scale-110 rotate-12" : ""}`}>
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                        <IconComponent className="h-6 w-6" />
                      </div>
                    </div>

                    {/* Bottom Content */}
                    <div className="space-y-3">
                      <h3 className="text-2xl font-bold">{role.name}</h3>
                      <p className="text-white/90 text-sm leading-relaxed">
                        {role.description}
                      </p>
                      
                      {/* Selection Indicator */}
                      <div className={`flex items-center justify-between transition-all duration-300 ${
                        isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      }`}>
                        <span className="text-sm font-medium">
                          {isSelected ? "Selected" : "Click to select"}
                        </span>
                        <ChevronRight className="h-5 w-5" />
                      </div>
                    </div>
                  </div>

                  {/* Selection Checkmark */}
                  {isSelected && (
                    <div className="absolute top-4 left-4 bg-green-500 rounded-full p-2 animate-pulse">
                      <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Continue Button */}
        <div className="text-center">
          <button
            onClick={handleContinue}
            disabled={!selected}
            className={`group relative px-12 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
              selected 
                ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg hover:shadow-xl hover:from-green-700 hover:to-emerald-700" 
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            <span className="relative z-10 flex items-center">
              Continue to Registration
              {selected && (
                <ChevronRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              )}
            </span>
            {selected && (
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity" />
            )}
          </button>
          
          {!selected && (
            <p className="text-gray-500 text-sm mt-3">
              Please select a role to continue
            </p>
          )}
        </div>
      </main>
    </div>
  );
}