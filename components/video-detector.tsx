"use client"

import type React from "react"

import { useState } from "react"
import { Upload, AlertCircle, CheckCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function VideoDetector() {
  const [activeTab, setActiveTab] = useState("upload")
  const [videoUrl, setVideoUrl] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [result, setResult] = useState<null | { isAI: boolean; confidence: number }>(null)
  const [error, setError] = useState("")

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
      setError("")
    }
  }

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVideoUrl(e.target.value)
    setError("")
  }

  const simulateAnalysis = () => {
    setIsAnalyzing(true)
    setProgress(0)
    setResult(null)
    setError("")

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsAnalyzing(false)
          // Randomly determine if AI was used (for demo purposes)
          const isAI = Math.random() > 0.5
          setResult({
            isAI,
            confidence: Math.floor(Math.random() * 30) + (isAI ? 70 : 20),
          })
          return 100
        }
        return prev + 5
      })
    }, 200)
  }

  const handleAnalyze = () => {
    if (activeTab === "upload" && !file) {
      setError("Please select a video file to analyze")
      return
    }

    if (activeTab === "url" && (!videoUrl || !videoUrl.trim())) {
      setError("Please enter a valid video URL")
      return
    }

    simulateAnalysis()
  }

  return (
    <Card className="w-full max-w-3xl mx-auto shadow-lg">
      <CardContent className="p-6">
        <Tabs defaultValue="upload" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="upload">Upload Video</TabsTrigger>
            <TabsTrigger value="url">Video URL</TabsTrigger>
          </TabsList>

          <TabsContent value="upload" className="space-y-4">
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-8 text-center">
              {file ? (
                <div className="space-y-2">
                  <CheckCircle className="h-8 w-8 text-green-500 mx-auto" />
                  <p className="text-sm font-medium">{file.name}</p>
                  <p className="text-xs text-slate-500">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                  <Button variant="outline" size="sm" onClick={() => setFile(null)}>
                    Change File
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <Upload className="h-10 w-10 text-slate-400 mx-auto" />
                  <p className="text-slate-600 dark:text-slate-400">
                    Drag and drop your video file here or click to browse
                  </p>
                  <Input
                    id="video-upload"
                    type="file"
                    accept="video/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                  <Button variant="outline" onClick={() => document.getElementById("video-upload")?.click()}>
                    Select Video
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="url" className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="video-url" className="text-sm font-medium">
                Enter video URL
              </label>
              <Input
                id="video-url"
                type="url"
                placeholder="https://example.com/video.mp4"
                value={videoUrl}
                onChange={handleUrlChange}
              />
              <p className="text-xs text-slate-500">Supports YouTube, Vimeo, and direct video links</p>
            </div>
          </TabsContent>

          {error && (
            <Alert variant="destructive" className="mt-4">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {isAnalyzing && (
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                <p className="text-sm font-medium">Analyzing video...</p>
              </div>
              <Progress value={progress} className="h-2" />
              <p className="text-xs text-slate-500">This may take a few minutes depending on the video length</p>
            </div>
          )}

          {result && (
            <div className="mt-6 space-y-4">
              <Alert variant={result.isAI ? "destructive" : "default"}>
                {result.isAI ? <AlertCircle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                <AlertTitle>{result.isAI ? "AI Detected" : "No AI Detected"}</AlertTitle>
                <AlertDescription>
                  {result.isAI
                    ? `Our analysis indicates this video was likely created or modified using AI with ${result.confidence}% confidence.`
                    : `Our analysis indicates this is likely an authentic video with ${result.confidence}% confidence.`}
                </AlertDescription>
              </Alert>

              <div className="bg-slate-100 dark:bg-slate-800 p-4 rounded-lg">
                <h3 className="font-medium mb-2">Detection Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Confidence Score:</span>
                    <span className="font-medium">{result.confidence}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Analysis Method:</span>
                    <span className="font-medium">Deep Learning + Forensic</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Analyzed Frames:</span>
                    <span className="font-medium">240</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <Button className="w-full mt-6" size="lg" onClick={handleAnalyze} disabled={isAnalyzing}>
            {isAnalyzing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              "Analyze Video"
            )}
          </Button>
        </Tabs>
      </CardContent>
    </Card>
  )
}
