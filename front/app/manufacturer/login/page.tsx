"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Leaf, User } from "lucide-react";

export default function ManufacturerLogin() {
  const router = useRouter();

  const [formData, setFormData] = useState({ username: "", pin: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async () => {
    if (!formData.username || !formData.pin) {
      setError("Please fill all required fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/manufacturer/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");

      localStorage.setItem("token", data.token);

      const meRes = await fetch("http://localhost:5000/api/auth/me", {
        headers: { Authorization: `Bearer ${data.token}` },
      });
      if (meRes.ok) {
        const meData = await meRes.json();
        localStorage.setItem("user", JSON.stringify(meData.user));
      }

      router.push("/manufacturer/home");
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
              className="flex items-center text-gray-600 hover:text-green-600 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-1" /> Back
            </button>
            <div className="flex items-center space-x-2">
              <Leaf className="h-6 w-6 text-green-600" />
              <span className="text-lg font-bold text-gray-900">
                AyurChain
              </span>
            </div>
            <div className="w-10" />
          </div>
        </div>
      </header>

      <main className="flex flex-col items-center flex-grow p-8 md:p-40">
        <div className="w-full max-w-md bg-white p-6 rounded-xl shadow-md space-y-6">
          <h1 className="text-2xl font-bold text-gray-800 text-center">
            Manufacturer Login
          </h1>
          {error && (
            <p className="text-red-600 text-center bg-red-50 py-2 rounded">
              {error}
            </p>
          )}

          <div className="relative">
            <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <div className="relative">
            <input
              type="password"
              name="pin"
              placeholder="Enter PIN"
              value={formData.pin}
              onChange={handleChange}
              className="w-full border border-gray-300 px-3 py-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Logging In..." : "Login"}
          </button>

          <p className="text-center text-gray-600 text-sm">
            Don't have an account?{" "}
            <button
              onClick={() => router.push("/manufacturer/signup")}
              className="text-green-600 hover:underline font-medium"
            >
              Sign Up
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}
