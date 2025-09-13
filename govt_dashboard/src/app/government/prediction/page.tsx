"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, Clock, BarChart3, Calendar, AlertTriangle } from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
} from "recharts"

export default function TrafficPredictionPage() {
  const congestionForecastData = [
    { time: "Now", congestion: 45, historical: 42 },
    { time: "15 min", congestion: 65, historical: 58 },
    { time: "30 min", congestion: 78, historical: 72 },
    { time: "45 min", congestion: 82, historical: 85 },
    { time: "60 min", congestion: 75, historical: 78 },
    { time: "75 min", congestion: 68, historical: 65 },
    { time: "90 min", congestion: 55, historical: 52 },
  ]

  const peakHoursData = [
    { hour: "6 AM", congestion: 25, incidents: 2 },
    { hour: "7 AM", congestion: 45, incidents: 5 },
    { hour: "8 AM", congestion: 85, incidents: 12 },
    { hour: "9 AM", congestion: 90, incidents: 15 },
    { hour: "10 AM", congestion: 65, incidents: 8 },
    { hour: "11 AM", congestion: 55, incidents: 6 },
    { hour: "12 PM", congestion: 70, incidents: 9 },
    { hour: "1 PM", congestion: 75, incidents: 10 },
    { hour: "2 PM", congestion: 60, incidents: 7 },
    { hour: "3 PM", congestion: 65, incidents: 8 },
    { hour: "4 PM", congestion: 70, incidents: 9 },
    { hour: "5 PM", congestion: 80, incidents: 11 },
    { hour: "6 PM", congestion: 88, incidents: 14 },
    { hour: "7 PM", congestion: 92, incidents: 16 },
    { hour: "8 PM", congestion: 85, incidents: 12 },
    { hour: "9 PM", congestion: 65, incidents: 8 },
    { hour: "10 PM", congestion: 45, incidents: 5 },
    { hour: "11 PM", congestion: 30, incidents: 3 },
  ]

  const weeklyTrendsData = [
    { day: "Mon", avgCongestion: 72, incidents: 15, peakCongestion: 85 },
    { day: "Tue", avgCongestion: 68, incidents: 12, peakCongestion: 82 },
    { day: "Wed", avgCongestion: 75, incidents: 18, peakCongestion: 88 },
    { day: "Thu", avgCongestion: 78, incidents: 20, peakCongestion: 90 },
    { day: "Fri", avgCongestion: 85, incidents: 25, peakCongestion: 95 },
    { day: "Sat", avgCongestion: 55, incidents: 8, peakCongestion: 65 },
    { day: "Sun", avgCongestion: 35, incidents: 5, peakCongestion: 45 },
  ]

  const handlePredictionAction = (alertType: string, message: string) => {
    console.log(`[v0] Taking action for: ${alertType} - ${message}`)

    switch (alertType) {
      case "warning":
        alert("Signal optimization initiated for MG Road. Traffic flow should improve in 5-10 minutes.")
        break
      case "info":
        alert("Normal signal timing restored on Outer Ring Road.")
        break
      case "alert":
        alert("Traffic patrol dispatched to investigate unusual pattern on Brigade Road.")
        break
      default:
        alert("Action taken for traffic prediction alert.")
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold font-varien">Traffic Prediction</h1>
        <p className="text-muted-foreground font-geomanist">AI-powered traffic forecasting and historical analysis</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Next 90 Minutes Congestion Forecast
          </CardTitle>
          <CardDescription>AI-powered predictions vs historical patterns</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={congestionForecastData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis domain={[0, 100]} />
                <Tooltip
                  formatter={(value, name) => [`${value}%`, name === "congestion" ? "Predicted" : "Historical"]}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="congestion"
                  stroke="#53161D"
                  strokeWidth={3}
                  name="Predicted Congestion"
                  dot={{ fill: "#53161D", strokeWidth: 2, r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="historical"
                  stroke="#FFFBF0"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Historical Average"
                  dot={{ fill: "#FFFBF0", strokeWidth: 2, r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Peak Congestion Hours (24h)
            </CardTitle>
            <CardDescription>Hourly traffic patterns and incident correlation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={peakHoursData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis yAxisId="left" domain={[0, 100]} />
                  <YAxis yAxisId="right" orientation="right" domain={[0, 20]} />
                  <Tooltip
                    formatter={(value, name) => [
                      name === "congestion" ? `${value}%` : `${value} incidents`,
                      name === "congestion" ? "Congestion" : "Incidents",
                    ]}
                  />
                  <Legend />
                  <Bar yAxisId="left" dataKey="congestion" fill="#53161D" name="Congestion %" radius={[2, 2, 0, 0]} />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="incidents"
                    stroke="#FFFBF0"
                    strokeWidth={2}
                    name="Incidents"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Prediction Accuracy */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Prediction Accuracy
            </CardTitle>
            <CardDescription>Model performance and reliability metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">94.2%</p>
                  <p className="text-sm text-muted-foreground">Overall Accuracy</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-accent">87.5%</p>
                  <p className="text-sm text-muted-foreground">Peak Hour Accuracy</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={[
                        { timeframe: "15-min", accuracy: 96 },
                        { timeframe: "30-min", accuracy: 92 },
                        { timeframe: "45-min", accuracy: 88 },
                        { timeframe: "60-min", accuracy: 85 },
                        { timeframe: "90-min", accuracy: 80 },
                      ]}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="timeframe" />
                      <YAxis domain={[70, 100]} />
                      <Tooltip formatter={(value) => [`${value}%`, "Accuracy"]} />
                      <Area type="monotone" dataKey="accuracy" stroke="#53161D" fill="#53161D" fillOpacity={0.3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Weekly Historical Trends
          </CardTitle>
          <CardDescription>Traffic patterns and incident analysis over the past week</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyTrendsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis yAxisId="left" domain={[0, 100]} />
                <YAxis yAxisId="right" orientation="right" domain={[0, 30]} />
                <Tooltip
                  formatter={(value, name) => [
                    name === "incidents" ? `${value} incidents` : `${value}%`,
                    name === "avgCongestion"
                      ? "Avg Congestion"
                      : name === "peakCongestion"
                        ? "Peak Congestion"
                        : "Incidents",
                  ]}
                />
                <Legend />
                <Bar
                  yAxisId="left"
                  dataKey="avgCongestion"
                  fill="#FFFBF0"
                  name="Avg Congestion"
                  radius={[2, 2, 0, 0]}
                />
                <Bar
                  yAxisId="left"
                  dataKey="peakCongestion"
                  fill="#53161D"
                  name="Peak Congestion"
                  radius={[2, 2, 0, 0]}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="incidents"
                  stroke="#114611"
                  strokeWidth={3}
                  name="Incidents"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Predictive Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-primary" />
            Predictive Alerts
          </CardTitle>
          <CardDescription>Proactive notifications based on traffic predictions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              {
                type: "warning",
                message: "Heavy congestion expected on MG Road in 25 minutes",
                action: "Consider pre-emptive signal optimization",
                time: "8:35 AM",
              },
              {
                type: "info",
                message: "Traffic flow improving on Outer Ring Road",
                action: "Normal signal timing can be restored",
                time: "8:30 AM",
              },
              {
                type: "alert",
                message: "Unusual traffic pattern detected on Brigade Road",
                action: "Investigate potential incident or event",
                time: "8:25 AM",
              },
            ].map((alert, index) => (
              <div key={index} className="flex items-start justify-between p-3 rounded-lg border">
                <div className="flex items-start space-x-3">
                  <div
                    className={`w-2 h-2 rounded-full mt-2 ${
                      alert.type === "warning" ? "bg-destructive" : alert.type === "alert" ? "bg-accent" : "bg-primary"
                    }`}
                  ></div>
                  <div>
                    <p className="font-medium text-sm">{alert.message}</p>
                    <p className="text-xs text-muted-foreground">{alert.action}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">{alert.time}</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="mt-1 bg-transparent"
                    onClick={() => handlePredictionAction(alert.type, alert.message)}
                  >
                    Act
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
