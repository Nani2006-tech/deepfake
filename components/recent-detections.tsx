import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function RecentDetections() {
  const recentDetections = [
    {
      id: 1,
      title: "Political Speech",
      timestamp: "2 hours ago",
      isAI: true,
      confidence: 94,
    },
    {
      id: 2,
      title: "News Interview",
      timestamp: "5 hours ago",
      isAI: false,
      confidence: 87,
    },
    {
      id: 3,
      title: "Celebrity Statement",
      timestamp: "Yesterday",
      isAI: true,
      confidence: 91,
    },
    {
      id: 4,
      title: "Product Review",
      timestamp: "2 days ago",
      isAI: false,
      confidence: 82,
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Recent Detections</CardTitle>
        <CardDescription>Latest videos analyzed by our community</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentDetections.map((detection) => (
            <div
              key={detection.id}
              className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg"
            >
              <div>
                <h3 className="font-medium">{detection.title}</h3>
                <p className="text-xs text-slate-500">{detection.timestamp}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={detection.isAI ? "destructive" : "default"}>
                  {detection.isAI ? "AI Detected" : "Authentic"}
                </Badge>
                <span className="text-xs font-medium">{detection.confidence}%</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
