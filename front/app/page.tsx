import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Leaf, Shield, Eye, Users, ArrowRight, CheckCircle } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Navigation */}
      <nav className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-balance">HerbalChain</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/signup">
              <Button>Sign Up</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold mb-6 text-balance">Blockchain-powered Herbal Supply Chain</h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty">
            Your team's toolkit to stop configuring and start innovating. Securely build, deploy, and scale the best
            herbal supply chain experiences with complete transparency.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/login">
              <Button size="lg" className="px-8">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/consumer">
              <Button variant="outline" size="lg" className="px-8 bg-transparent">
                Try Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Transparency</div>
              <div className="text-xs text-muted-foreground mt-1">in supply chain</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-primary mb-2">50%</div>
              <div className="text-sm text-muted-foreground">Faster</div>
              <div className="text-xs text-muted-foreground mt-1">quality verification</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-primary mb-2">200%</div>
              <div className="text-sm text-muted-foreground">Increase</div>
              <div className="text-xs text-muted-foreground mt-1">in consumer trust</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-primary mb-2">3x</div>
              <div className="text-sm text-muted-foreground">Faster</div>
              <div className="text-xs text-muted-foreground mt-1">to trace + verify</div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-balance">How It Works</h2>
          <p className="text-muted-foreground text-pretty">
            Complete transparency from farm to consumer through blockchain technology
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <Card>
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Collector</CardTitle>
              <CardDescription>
                Farmers and wild collectors record harvest data with GPS location and quality photos
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-secondary" />
              </div>
              <CardTitle className="text-lg">Processor</CardTitle>
              <CardDescription>
                Processing facilities add drying, grinding, and packaging steps to the blockchain
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="h-6 w-6 text-accent" />
              </div>
              <CardTitle className="text-lg">Laboratory</CardTitle>
              <CardDescription>
                Independent labs verify quality, purity, and authenticity with certified results
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Leaf className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Manufacturer</CardTitle>
              <CardDescription>
                Final products are created with complete ingredient traceability and QR codes
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <Eye className="h-6 w-6 text-secondary" />
              </div>
              <CardTitle className="text-lg">Consumer</CardTitle>
              <CardDescription>Scan QR codes to see complete product journey from farm to shelf</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Key Features */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-balance">Key Features</h2>
          <p className="text-muted-foreground text-pretty">
            Tools for your team and stakeholders to share feedback and iterate faster
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Trust
              </CardTitle>
              <CardDescription>
                Immutable blockchain records ensure data integrity and prevent tampering throughout the supply chain
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-secondary" />
                Transparency
              </CardTitle>
              <CardDescription>
                Complete visibility into every step of the herbal product journey from harvest to consumer
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-accent" />
                Traceability
              </CardTitle>
              <CardDescription>
                Instant access to product origins, processing history, and quality certifications
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Sustainability Badges */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-4 text-balance">Sustainability Certifications</h2>
        </div>
        <div className="flex justify-center gap-4 flex-wrap">
          <Badge variant="secondary" className="px-4 py-2">
            <Leaf className="h-4 w-4 mr-2" />
            Organic Certified
          </Badge>
          <Badge variant="secondary" className="px-4 py-2">
            <Shield className="h-4 w-4 mr-2" />
            Fair Trade
          </Badge>
          <Badge variant="secondary" className="px-4 py-2">
            <CheckCircle className="h-4 w-4 mr-2" />
            Geo-fence Verified
          </Badge>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Leaf className="h-6 w-6 text-primary" />
              <span className="font-semibold">HerbalChain</span>
            </div>
            <p className="text-sm text-muted-foreground">© 2024 HerbalChain. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
  