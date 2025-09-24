"use client"
import { useRouter } from "next/navigation"
import { useState } from "react"
import Link from "next/link"

import { AuthGuard } from "@/components/auth-guard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function CreateBatchPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    id: "",
    species: "",
    quantity: "",
    unit: "kg",
  })

  const submit = () => {
    if (!form.id || !form.species || !form.quantity) return
    const now = new Date().toISOString().slice(0, 10)
    const batch = {
      id: form.id,
      collectorId: "COL-NEW",
      species: form.species,
      originalQuantity: Number(form.quantity),
      currentQuantity: Number(form.quantity),
      unit: form.unit,
      receivedDate: now,
      status: "received" as const,
      progress: 0,
      steps: [] as any[],
    }
    localStorage.setItem("processor_new_batch", JSON.stringify(batch))
    router.push("/dashboard/processor")
  }

  return (
    <AuthGuard allowedRoles={["processor"]}>
      <div className="container mx-auto px-4 py-8 max-w-xl">
        <Card>
          <CardHeader>
            <CardTitle>Create New Batch</CardTitle>
            <CardDescription>Provide minimal details to create a batch.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="id">Batch ID</Label>
              <Input id="id" placeholder="e.g., BATCH-010" value={form.id} onChange={(e) => setForm({ ...form, id: e.target.value })} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="species">Species</Label>
              <Input id="species" placeholder="e.g., Tulsi" value={form.species} onChange={(e) => setForm({ ...form, species: e.target.value })} />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2">
                <Label htmlFor="qty">Quantity</Label>
                <Input id="qty" type="number" min={0} placeholder="e.g., 25" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
              </div>
              <div>
                <Label htmlFor="unit">Unit</Label>
                <Input id="unit" placeholder="kg" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} />
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <Button onClick={submit} className="flex-1">Create</Button>
              <Link href="/dashboard/processor" className="flex-1">
                <Button variant="outline" className="w-full">Cancel</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </AuthGuard>
  )
}
