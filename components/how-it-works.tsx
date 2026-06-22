import { Lightbulb, Zap, Shield, BarChart } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HowItWorks() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">How It Works</CardTitle>
        <CardDescription>Our AI detection technology analyzes videos using multiple techniques</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex gap-4">
          <div className="bg-primary/10 p-2 rounded-full h-fit">
            <Lightbulb className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-medium mb-1">Deep Learning Analysis</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Our neural networks analyze facial movements, lighting inconsistencies, and unnatural patterns.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="bg-primary/10 p-2 rounded-full h-fit">
            <Zap className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-medium mb-1">Temporal Consistency</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              We check for frame-to-frame consistency that AI-generated videos often struggle with.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="bg-primary/10 p-2 rounded-full h-fit">
            <Shield className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-medium mb-1">Digital Forensics</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              We examine metadata, compression artifacts, and other digital fingerprints.
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="bg-primary/10 p-2 rounded-full h-fit">
            <BarChart className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-medium mb-1">Confidence Scoring</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Our system provides a confidence score based on multiple detection methods.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
