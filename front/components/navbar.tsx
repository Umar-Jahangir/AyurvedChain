"use client";

import { useRouter } from "next/navigation";
import { LogOut, ArrowLeft, Leaf } from "lucide-react";

export default function Navbar() {
  const router = useRouter();

  return (
    <div className="flex items-center justify-between bg-white shadow px-6 py-3">
      {/* Left */}
      <div className="flex items-center space-x-3">
        <button onClick={() => router.back()} className="text-gray-600 hover:text-green-600">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <Leaf className="h-6 w-6 text-green-600" />
        <span className="font-bold text-lg text-green-700">AyurChain</span>
      </div>

      {/* Right */}
      <button
        onClick={() => router.push("/manufacturer/login")}
        className="flex items-center space-x-2 text-red-600 hover:text-red-800"
      >
        <LogOut className="h-5 w-5" />
        <span>Logout</span>
      </button>
    </div>
  );
}
