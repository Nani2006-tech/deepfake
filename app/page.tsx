import { Suspense } from "react"
import VideoDetector from "@/components/video-detector"
import HowItWorks from "@/components/how-it-works"
import RecentDetections from "@/components/recent-detections"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 py-12">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl mb-4">
            AI Video Detector
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Upload a video or provide a URL to analyze if artificial intelligence was used in its creation.
          </p>
        </header>

        <Suspense fallback={<div className="h-96 flex items-center justify-center">Loading detector...</div>}>
          <VideoDetector />
        </Suspense>

        <div className="mt-24 grid md:grid-cols-2 gap-12">
          <HowItWorks />
          <RecentDetections />
        </div>
      </div>
    </main>
  )
}
