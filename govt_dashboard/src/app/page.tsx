import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Shield, Users, Navigation, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* <div className="bg-red-500 text-red p-4">Tailwind Test 🌈</div> */}
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Navigation className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground font-historica">Saarthi</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="#features"
              className="text-muted-foreground hover:text-foreground transition-colors font-geomanist"
            >
              Features
            </Link>
            <Link
              href="/about"
              className="text-muted-foreground hover:text-foreground transition-colors font-geomanist"
            >
              About
            </Link>
            <div className="flex items-center space-x-2">
              <ThemeToggle />
              <Button variant="outline" asChild>
                <Link href="/login">Government Login</Link>
              </Button>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-4 font-geomanist">
            Smart Traffic Management for India
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6 font-varien">
            Guiding India's Roads,
            <span className="text-primary"> Saving Precious Lives</span>
          </h1>
          <p className="text-xl text-muted-foreground text-pretty mb-8 max-w-2xl mx-auto">
            Revolutionary traffic management system that connects citizens and government for safer, smarter roads
            across India. Real-time monitoring, emergency response, and intelligent routing in one platform.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="text-lg px-8" asChild>
              <Link href="/login">
                <Shield className="w-5 h-5 mr-2" />
                Government Login
              </Link>
            </Button>
          </div>

          {/* Live Traffic Preview */}
          <Card className="max-w-3xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center justify-center gap-2 font-nura">
                <MapPin className="w-5 h-5 text-primary" />
                Live Traffic Heatmap Preview
              </CardTitle>
              <CardDescription className="font-geomanist">
                Real-time traffic monitoring across major Indian cities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative bg-muted rounded-lg h-64 flex items-center justify-center overflow-hidden">
                {/* Mock heatmap visualization */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/30 to-destructive/20"></div>
                <div className="relative z-10 text-center">
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                      <span className="text-sm font-geomanist">Low Traffic</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                      <span className="text-sm font-geomanist">Moderate</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-destructive rounded-full animate-pulse"></div>
                      <span className="text-sm font-geomanist">Heavy Traffic</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">Interactive map available after login</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-varien">Comprehensive Traffic Management</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Empowering citizens and government with real-time data, emergency response, and intelligent traffic
              solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Citizen Features */}
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="font-nura">For Citizens</CardTitle>
                <CardDescription className="font-geomanist">
                  Real-time traffic updates and emergency features
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    Live traffic heatmaps
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    Smart route planning
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    Incident reporting
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                    Emergency SOS system
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Government Features */}
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="font-nura">For Government</CardTitle>
                <CardDescription className="font-geomanist">
                  Advanced monitoring and management dashboard
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                    Traffic flow monitoring
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                    Emergency management
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                    Predictive analytics
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                    Violation detection
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Emergency Features */}
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mb-4">
                  <AlertTriangle className="w-6 h-6 text-destructive" />
                </div>
                <CardTitle className="font-nura">Emergency Response</CardTitle>
                <CardDescription className="font-geomanist">
                  Rapid response system for critical situations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-destructive rounded-full"></div>
                    One-tap SOS alerts
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-destructive rounded-full"></div>
                    Green corridor creation
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-destructive rounded-full"></div>
                    Automatic rerouting
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-destructive rounded-full"></div>
                    Real-time coordination
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-6 h-6 bg-primary rounded-lg flex items-center justify-center">
              <Navigation className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold font-historica">Saarthi</span>
          </div>
          <p className="text-muted-foreground mb-4 font-geomanist">Guiding India's Roads, Saving Precious Lives</p>
          <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-foreground transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
