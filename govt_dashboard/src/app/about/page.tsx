import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation, Shield, MapPin, AlertTriangle, TrendingUp, Camera } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Navigation className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">Saarthi</span>
          </div>
          <nav className="flex items-center space-x-6">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
              Home
            </Link>
            <Button variant="outline" asChild>
              <Link href="/login">Login</Link>
            </Button>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              About Saarthi
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Revolutionizing Traffic Management
              <span className="text-primary"> Across India</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Saarthi is India's most advanced traffic management system, designed to create safer roads, reduce
              congestion, and save lives through intelligent technology and real-time coordination.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To create a comprehensive, intelligent traffic management ecosystem that connects citizens, government
                  agencies, and emergency services for safer, more efficient transportation across India.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To eliminate traffic-related fatalities and create a future where every journey is safe, predictable,
                  and efficient through the power of technology and data-driven insights.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Key Features */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12">Comprehensive Traffic Solutions</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <MapPin className="w-8 h-8 text-primary mb-2" />
                  <CardTitle>Real-time Monitoring</CardTitle>
                  <CardDescription>Live traffic data and heatmaps</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Advanced sensors and AI-powered analytics provide real-time traffic insights across major cities.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <AlertTriangle className="w-8 h-8 text-destructive mb-2" />
                  <CardTitle>Emergency Response</CardTitle>
                  <CardDescription>Rapid incident management</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Instant emergency alerts, green corridor creation, and coordinated response systems.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Camera className="w-8 h-8 text-accent mb-2" />
                  <CardTitle>Violation Detection</CardTitle>
                  <CardDescription>Automated enforcement</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    AI-powered cameras detect violations and generate automated challans for better compliance.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-muted/30 rounded-lg p-8 mb-16">
            <h2 className="text-2xl font-bold text-center mb-8">Impact Across India</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Cities Connected</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">25%</div>
                <div className="text-sm text-muted-foreground">Accident Reduction</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">30%</div>
                <div className="text-sm text-muted-foreground">Traffic Improvement</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <div className="text-sm text-muted-foreground">Monitoring</div>
              </div>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-center mb-8">Powered by Advanced Technology</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Artificial Intelligence</h3>
                <p className="text-sm text-muted-foreground">
                  Machine learning algorithms for traffic prediction and pattern analysis
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-semibold mb-2">IoT Sensors</h3>
                <p className="text-sm text-muted-foreground">Network of smart sensors for real-time data collection</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-destructive" />
                </div>
                <h3 className="font-semibold mb-2">Big Data Analytics</h3>
                <p className="text-sm text-muted-foreground">
                  Processing millions of data points for actionable insights
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Transform Traffic Management?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join the revolution in smart traffic management. Access the government portal to start monitoring and
              managing traffic in your jurisdiction.
            </p>
            <Button size="lg" asChild>
              <Link href="/login">
                <Shield className="w-5 h-5 mr-2" />
                Access Government Portal
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
