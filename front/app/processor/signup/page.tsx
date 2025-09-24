"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Leaf, User, Mail, Key } from "lucide-react";

export default function Signup() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    username: "",
    displayName: "",
    email: "",
    pin: "",
    confirmPin: "",
    registrationCode: "",
    role: "user",
    deviceId: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const roles = [
    { value: "user", label: "Regular User" },
    { value: "lab", label: "Lab Technician" },
    { value: "admin", label: "Administrator" },
    { value: "supplier", label: "Supplier" }
  ];

  useEffect(() => {
    setFormData((prev) => ({ 
      ...prev, 
      deviceId: "device_" + Math.random().toString(36).substring(2, 10) 
    }));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async () => {
    if (!formData.username || !formData.displayName || !formData.pin || !formData.confirmPin || !formData.registrationCode) {
      setError("Please fill all required fields.");
      return;
    }
    if (formData.pin !== formData.confirmPin) {
      setError("PINs do not match.");
      return;
    }
    if (formData.pin.length < 4) {
      setError("PIN must be at least 4 characters.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Signup failed");

      router.push("/login");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <button
              onClick={() => router.back()}
              className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-1" />
              Back
            </button>

            <div className="flex items-center space-x-2">
              <Leaf className="h-6 w-6 text-blue-600" />
              <span className="text-lg font-bold text-gray-900">VedaChain</span>
            </div>

            <div className="w-10" />
          </div>
        </div>
      </header>

      <main className="flex flex-col items-center flex-grow p-4 md:p-8">
        <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md space-y-4">
          <h1 className="text-2xl font-bold text-gray-800 text-center">Sign Up</h1>
          {error && <p className="text-red-600 text-center bg-red-50 py-2 rounded">{error}</p>}

          {/* Username */}
          <div className="relative">
            <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              name="username"
              placeholder="Username *"
              value={formData.username}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Display Name */}
          <div className="relative">
            <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              name="displayName"
              placeholder="Full Name *"
              value={formData.displayName}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="email"
              name="email"
              placeholder="Email (optional)"
              value={formData.email}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Role */}
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {roles.map((role) => (
              <option key={role.value} value={role.value}>
                {role.label}
              </option>
            ))}
          </select>

          {/* PIN */}
          <div className="relative">
            <Key className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="password"
              name="pin"
              placeholder="Enter PIN *"
              value={formData.pin}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Confirm PIN */}
          <div className="relative">
            <Key className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="password"
              name="confirmPin"
              placeholder="Confirm PIN *"
              value={formData.confirmPin}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Registration Code */}
          <input
            type="text"
            name="registrationCode"
            placeholder="Registration Code *"
            value={formData.registrationCode}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          {/* Device ID (Read-only) */}
          <div>
            <label className="block text-sm text-gray-600 mb-1">Device ID</label>
            <input
              type="text"
              value={formData.deviceId}
              readOnly
              className="w-full border border-gray-300 px-3 py-3 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>

          <p className="text-center text-gray-600 text-sm">
            Already have an account?{" "}
            <button onClick={() => router.push("/login")} className="text-blue-600 hover:underline font-medium">
              Login
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}