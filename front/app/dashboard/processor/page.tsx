"use client"
import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { AuthGuard } from "@/components/auth-guard"
import { UserMenu } from "@/components/user-menu"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import {
  Leaf,
  Plus,
  Package,
  Clock,
  CheckCircle,
  Home,
  BarChart2,
  Settings,
  PackageSearch,
  X,
} from "lucide-react"

interface ProcessingStep {
  id: string
  type: string
  date: string
  inputQuantity: number
  outputQuantity: number
  status: "completed" | "in-progress" | "pending"
}

interface Batch {
  id: string
  collectorId: string
  species: string
  originalQuantity: number
  currentQuantity: number
  unit: string
  receivedDate: string
  status: "received" | "processing" | "completed"
  steps: ProcessingStep[]
  progress: number
}

export default function ProcessorDashboard() {
  const [user, setUser] = useState<{ username: string; role: string } | null>(null)
  const [activeNav, setActiveNav] = useState<"dashboard" | "batches" | "reports" | "settings">("dashboard")
  const tableRef = useRef<HTMLDivElement | null>(null)
  const router = useRouter()

  const [batches, setBatches] = useState<Batch[]>([
    {
      id: "BATCH-001",
      collectorId: "COL-001",
      species: "Ashwagandha",
      originalQuantity: 25,
      currentQuantity: 22,
      unit: "kg",
      receivedDate: "2024-01-15",
      status: "processing",
      progress: 60,
      steps: [
        {
          id: "STEP-001",
          type: "Drying",
          date: "2024-01-16",
          inputQuantity: 25,
          outputQuantity: 23,
          status: "completed",
        },
        {
          id: "STEP-002",
          type: "Grinding",
          date: "2024-01-17",
          inputQuantity: 23,
          outputQuantity: 22,
          status: "completed",
        },
        {
          id: "STEP-003",
          type: "Storage",
          date: "2024-01-18",
          inputQuantity: 22,
          outputQuantity: 22,
          status: "in-progress",
        },
      ],
    },
    {
      id: "BATCH-002",
      collectorId: "COL-002",
      species: "Tulsi",
      originalQuantity: 15,
      currentQuantity: 15,
      unit: "kg",
      receivedDate: "2024-01-14",
      status: "received",
      progress: 0,
      steps: [],
    },
    {
      id: "BATCH-003",
      collectorId: "COL-001",
      species: "Amla",
      originalQuantity: 30,
      currentQuantity: 26,
      unit: "kg",
      receivedDate: "2024-01-13",
      status: "completed",
      progress: 100,
      steps: [
        {
          id: "STEP-004",
          type: "Drying",
          date: "2024-01-14",
          inputQuantity: 30,
          outputQuantity: 28,
          status: "completed",
        },
        {
          id: "STEP-005",
          type: "Grinding",
          date: "2024-01-15",
          inputQuantity: 28,
          outputQuantity: 26,
          status: "completed",
        },
        {
          id: "STEP-006",
          type: "Packaging",
          date: "2024-01-16",
          inputQuantity: 26,
          outputQuantity: 26,
          status: "completed",
        },
      ],
    },
  ])

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const [selectedBatchId, setSelectedBatchId] = useState<string>("BATCH-001")
  const selectedBatch = useMemo(() => batches.find((b) => b.id === selectedBatchId) ?? batches[0], [batches, selectedBatchId])

  // earthy badge colors
  const getStatusColor = (status: string) => {
    switch (status) {
      case "received":
        return "bg-accent/20 text-accent"
      case "processing":
        return "bg-secondary/20 text-secondary"
      case "completed":
        return "bg-primary/20 text-primary"
      default:
        return "bg-muted text-foreground/60"
    }
  }

  const awaitingCount = useMemo(() => batches.filter((b) => b.status === "received").length, [batches])
  const inProgressCount = useMemo(() => batches.filter((b) => b.status === "processing").length, [batches])
  const readyCount = useMemo(() => batches.filter((b) => b.status === "completed").length, [batches])

  // Pull in any newly created batch from localStorage and focus it
  useEffect(() => {
    try {
      const nb = localStorage.getItem("processor_new_batch")
      if (nb) {
        const newBatch: Batch = JSON.parse(nb)
        setBatches((prev) => [newBatch, ...prev])
        setSelectedBatchId(newBatch.id)
        setActiveNav("batches")
        localStorage.removeItem("processor_new_batch")
        setTimeout(() => scrollToBatches(), 50)
      }
    } catch (e) {
      // ignore parse errors
    }
  }, [])

  const handleStartProcessing = () => {
    const batch = batches.find((b) => b.id === selectedBatchId)
    if (!batch) return
    if (batch.status === "received") {
      const now = new Date()
      setBatches((prev) =>
        prev.map((b) =>
          b.id === batch.id
            ? {
                ...b,
                status: "processing",
                progress: Math.max(10, b.progress),
                steps: [
                  ...b.steps,
                  {
                    id: `STEP-${Math.random().toString(36).slice(2, 7)}`,
                    type: "Drying",
                    date: now.toISOString().slice(0, 10),
                    inputQuantity: b.currentQuantity,
                    outputQuantity: b.currentQuantity,
                    status: "in-progress",
                  },
                ],
              }
            : b,
        ),
      )
    } else {
      router.push("/dashboard/processor/add-step")
    }
  }

  const handleDispatchToLab = () => {
    router.push("/dashboard/laboratory")
  }

  const scrollToBatches = () => {
    tableRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    setActiveNav("batches")
  }

  return (
    <AuthGuard allowedRoles={["processor"]}>
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center justify-between px-2 py-1">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-primary/10 rounded-lg">
                  <Leaf className="h-5 w-5 text-primary" />
                </div>
                <span className="font-semibold">AyurChain</span>
              </div>
              <CloseSidebarButton />
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Processor</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={activeNav === "dashboard"} onClick={() => setActiveNav("dashboard")}>
                      <button className="w-full flex items-center gap-2">
                        <Home />
                        <span>Dashboard</span>
                      </button>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={activeNav === "batches"} onClick={scrollToBatches}>
                      <button className="w-full flex items-center gap-2">
                        <PackageSearch />
                        <span>Batches</span>
                      </button>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={activeNav === "reports"} onClick={() => setActiveNav("reports")}>
                      <button className="w-full flex items-center gap-2">
                        <BarChart2 />
                        <span>Reports</span>
                      </button>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={activeNav === "settings"} onClick={() => setActiveNav("settings")}>
                      <button className="w-full flex items-center gap-2">
                        <Settings />
                        <span>Settings</span>
                      </button>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Batches quick list */}
            <SidebarGroup>
              <SidebarGroupLabel className="flex items-center justify-between">
                <span>Batches</span>
                <Link href="/dashboard/processor/create-batch">
                  <Button size="sm" variant="ghost" className="h-7 px-2">+ New</Button>
                </Link>
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {batches.map((b) => (
                    <SidebarMenuItem key={b.id}>
                      <SidebarMenuButton
                        asChild
                        isActive={selectedBatchId === b.id}
                        onClick={() => {
                          setSelectedBatchId(b.id)
                          setActiveNav("batches")
                          scrollToBatches()
                        }}
                      >
                        <button className="w-full flex items-center gap-2">
                          <Package className="h-4 w-4" />
                          <span className="flex-1 truncate">{b.id}</span>
                          <span className={cn("px-1.5 py-0.5 rounded text-[10px]", getStatusColor(b.status))}>{b.status}</span>
                        </button>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarSeparator />
          <SidebarFooter>
            <div className="px-2 pb-2">
              <Link href="/dashboard/processor/add-step">
                <Button className="w-full" size="sm">
                  <Plus className="mr-2 h-4 w-4" /> Add Step
                </Button>
              </Link>
            </div>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>

        <SidebarInset className="min-h-svh bg-gradient-to-br from-[#fdfdf6] via-[#f4f1ea] to-[#e9edc9]">
          {/* Top bar */}
          <header className="border-b bg-white/70 backdrop-blur-md sticky top-0 z-40">
            <div className="container mx-auto px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SidebarTrigger />
                <div className="flex items-center gap-2">
                  <Leaf className="h-5 w-5 text-primary" />
                  <span className="font-semibold">Processor Dashboard</span>
                </div>
                <Badge variant="outline" className="ml-2">v1</Badge>
              </div>
              <UserMenu />
            </div>
          </header>

          {/* Content area */}
          <div className="container mx-auto px-4 py-6">
            {/* Overview cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <Card className="bg-background/80 shadow-md border border-accent/20 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Awaiting Processing</p>
                      <p className="text-3xl font-bold text-primary mt-1">{awaitingCount}</p>
                    </div>
                    <Package className="h-6 w-6 text-primary" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-background/80 shadow-md border border-accent/20 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">In Progress</p>
                      <p className="text-3xl font-bold text-secondary mt-1">{inProgressCount}</p>
                    </div>
                    <Clock className="h-6 w-6 text-secondary" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-background/80 shadow-md border border-accent/20 backdrop-blur-sm">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Ready for Dispatch</p>
                      <p className="text-3xl font-bold text-accent mt-1">{readyCount}</p>
                    </div>
                    <CheckCircle className="h-6 w-6 text-accent" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Batch management table */}
              <Card className="lg:col-span-2 bg-background/80 shadow-md border border-accent/20 backdrop-blur-sm">
                <CardHeader className="pb-3">
                  <CardTitle>Batch Management</CardTitle>
                  <CardDescription>Track batches and processing status</CardDescription>
                </CardHeader>
                <CardContent ref={tableRef}>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[140px]">Batch ID</TableHead>
                          <TableHead>Species</TableHead>
                          <TableHead className="text-right">Weight</TableHead>
                          <TableHead className="w-[160px]">Status</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {batches.map((b) => (
                          <TableRow
                            key={b.id}
                            className={cn(
                              "cursor-pointer",
                              selectedBatchId === b.id && "bg-muted/50"
                            )}
                            onClick={() => setSelectedBatchId(b.id)}
                          >
                            <TableCell className="font-medium">{b.id}</TableCell>
                            <TableCell className="truncate">{b.species}</TableCell>
                            <TableCell className="text-right">{b.currentQuantity} {b.unit}</TableCell>
                            <TableCell>
                              <span className={cn("px-2 py-1 rounded-md text-xs font-medium", getStatusColor(b.status))}>
                                {b.status}
                              </span>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

              {/* Details / actions panel */}
              <div className="space-y-6">
                <Card className="bg-background/80 shadow-md border border-accent/20 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>Batch Details</CardTitle>
                    <CardDescription>Actions and live progress</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Selected</p>
                        <p className="font-semibold">{selectedBatch?.id} • {selectedBatch?.species}</p>
                      </div>
                      <span className={cn("px-2 py-1 rounded-md text-xs font-medium", getStatusColor(selectedBatch?.status ?? "received"))}>
                        {selectedBatch?.status}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Progress</span>
                        <span className="font-medium">{selectedBatch?.progress}%</span>
                      </div>
                      <Progress value={selectedBatch?.progress} className="h-2 rounded-full bg-muted [&>div]:bg-primary" />
                    </div>

                    <div className="space-y-3">
                      <p className="text-sm font-medium">Processing Actions</p>
                      <div className="flex gap-2">
                        <Button className="flex-1" onClick={handleStartProcessing}>
                          {selectedBatch?.status === "received" ? "Start Processing" : "Add Step"}
                        </Button>
                        <Button className="flex-1" variant="secondary" onClick={handleDispatchToLab}>
                          Dispatch to Lab
                        </Button>
                      </div>
                    </div>

                    {/* Steps progress short bars */}
                    <div className="space-y-3">
                      <p className="text-sm font-medium">Processing Steps</p>
                      {(["Drying", "Grinding", "Storage", "Packaging"] as const).map((name) => {
                        const step = selectedBatch?.steps.find((s) => s.type === name)
                        const value = step ? (step.status === "completed" ? 100 : step.status === "in-progress" ? 60 : 0) : 0
                        return (
                          <div key={name} className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">{name}</span>
                              <span className="font-medium">{value}%</span>
                            </div>
                            <Progress value={value} className="h-2 rounded-full bg-muted [&>div]:bg-secondary" />
                          </div>
                        )
                      })}
                    </div>

                    {/* Audit trail */}
                    <div className="space-y-3">
                      <p className="text-sm font-medium">Audit Trail</p>
                      <div className="space-y-3">
                        {(selectedBatch?.steps ?? []).map((s) => (
                          <div key={s.id} className="flex items-center justify-between rounded-md border px-3 py-2">
                            <div className="flex items-center gap-2">
                              <div
                                className={cn(
                                  "size-2 rounded-full",
                                  s.status === "completed" ? "bg-primary" : s.status === "in-progress" ? "bg-secondary" : "bg-muted-foreground"
                                )}
                              />
                              <span className="text-sm">{s.type}</span>
                            </div>
                            <span className="text-xs text-muted-foreground">{s.date}</span>
                          </div>
                        ))}
                        {selectedBatch?.steps.length === 0 && (
                          <p className="text-sm text-muted-foreground">No steps recorded yet.</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Actions card */}
                <Card className="bg-background/80 shadow-md border border-accent/20 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>Shortcuts for common tasks</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-3">
                    <Button variant="outline" className="flex-1" onClick={scrollToBatches}>View Batches</Button>
                    <Link href="/dashboard/processor/add-step" className="flex-1">
                      <Button className="w-full">+ New Step</Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </AuthGuard>
  )
}

function CloseSidebarButton() {
  const { setOpen, setOpenMobile, isMobile } = useSidebar()
  return (
    <button
      aria-label="Close sidebar"
      className="hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-sidebar-foreground/70 rounded-md p-1 transition-colors"
      onClick={() => (isMobile ? setOpenMobile(false) : setOpen(false))}
    >
      <X className="h-4 w-4" />
    </button>
  )
}
