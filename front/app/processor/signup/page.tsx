"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Leaf, User, Mail} from "lucide-react";

export default function ProcessorSignup() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    username: "",
    displayName: "",
    email: "",
    pin: "",
    confirmPin: "",
    registrationCode: "",
    deviceId: "",
    licenseNumber: "",
    contactName: "",
    phone: "",
    address: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      deviceId: "device_" + Math.random().toString(36).substring(2, 10),
    }));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async () => {
    if (
      !formData.username ||
      !formData.displayName ||
      !formData.pin ||
      !formData.confirmPin ||
      !formData.registrationCode ||
      !formData.licenseNumber ||
      !formData.contactName ||
      !formData.phone ||
      !formData.address
    ) {
      setError("Please fill all required fields.");
      return;
    }
    if (formData.pin !== formData.confirmPin) {
      setError("PINs do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/processor/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Signup failed");

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      router.push("/processor/home");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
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
              <span className="text-lg font-bold text-gray-900">AyurChain</span>
            </div>

            <div className="w-10" />
          </div>
        </div>
      </header>

      <main className="flex flex-col items-center flex-grow p-8">
        {/* Form Card */}
        <div className="w-full max-w-lg bg-white p-6 rounded-xl space-y-4">
          <h1 className="text-2xl font-bold text-gray-800 text-center">
            Processor Signup
          </h1>
          {error && <p className="text-red-600 text-center">{error}</p>}

          <div className="relative">
            <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <div className="relative">
            <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              name="displayName"
              placeholder="Full Name"
              value={formData.displayName}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <div className="relative">
            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="email"
              name="email"
              placeholder="Email (optional)"
              value={formData.email}
              onChange={handleChange}
              className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <input
            type="password"
            name="pin"
            placeholder="Enter PIN"
            value={formData.pin}
            onChange={handleChange}
            className="w-full border px-3 py-3 rounded-lg focus:ring-2 focus:ring-green-500"
          />

          <input
            type="password"
            name="confirmPin"
            placeholder="Confirm PIN"
            value={formData.confirmPin}
            onChange={handleChange}
            className="w-full border px-3 py-3 rounded-lg focus:ring-2 focus:ring-green-500"
          />
          
          <input
            type="text"
            name="licenseNumber"
            placeholder="License Number"
            value={formData.licenseNumber}
            onChange={handleChange}
            className="w-full border px-3 py-3 rounded-lg focus:ring-2 focus:ring-green-500"
          />

          <input
            type="text"
            name="contactName"
            placeholder="contact Name"
            value={formData.contactName}
            onChange={handleChange}
            className="w-full border px-3 py-3 rounded-lg focus:ring-2 focus:ring-green-500"
          />

          <input
            type="number"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border px-3 py-3 rounded-lg focus:ring-2 focus:ring-green-500"
          />

          <input
            type="text"
            name="address"
            placeholder="address"
            value={formData.address}
            onChange={handleChange}
            className="w-full border px-3 py-3 rounded-lg focus:ring-2 focus:ring-green-500"
          />

          <input
            type="text"
            name="registrationCode"
            placeholder="Registration Code"
            value={formData.registrationCode}
            onChange={handleChange}
            className="w-full border px-3 py-3 rounded-lg focus:ring-2 focus:ring-green-500"
          />

          <input
            type="text"
            value={formData.deviceId}
            readOnly
            className="w-full border px-3 py-3 rounded-lg bg-gray-100 text-gray-600"
          />

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>

          <p className="text-center text-gray-600 text-sm">
            Already have an account?{" "}
            <button
              onClick={() => router.push("/processor/login")}
              className="text-green-600 hover:underline"
            >
              Login
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}