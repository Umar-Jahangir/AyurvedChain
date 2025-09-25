"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function LabSignup() {
  const [form, setForm] = useState({ email: "", password: "", labName: "" });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-center text-xl">Laboratory Signup</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Laboratory Name"
            value={form.labName}
            onChange={(e) => setForm({ ...form, labName: e.target.value })}
          />
          <Input
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <Input
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <Button className="w-full">Sign Up</Button>
          <p className="text-sm text-center">
            Already have an account?{" "}
            <Link href="/laboratory/login" className="text-green-600 underline">
              Login
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
