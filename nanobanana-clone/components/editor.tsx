"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Upload, Sparkles, Loader2 } from "lucide-react"

export function Editor() {
  const [prompt, setPrompt] = useState("")
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setSelectedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleGenerate = async () => {
    if (!selectedImage || !prompt.trim()) {
      setError("Please upload an image and enter a prompt")
      return
    }

    setIsGenerating(true)
    setError(null)
    setGeneratedImage(null)

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image: selectedImage,
          prompt: prompt,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate image')
      }

      if (data.success && data.imageUrl) {
        setGeneratedImage(data.imageUrl)
      } else if (data.success && data.description) {
        setError('Generated description but no image: ' + data.description)
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred')
      console.error('Generation error:', err)
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <section id="editor" className="py-20">
      <div className="container">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4 md:text-4xl">Try The AI Editor</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the power of nano-banana's natural language image editing. Transform any photo with simple text
              commands.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Prompt Engine */}
            <Card className="p-6 border-2 border-primary/20">
              <div className="mb-4 flex items-center gap-2">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Prompt Engine</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">Transform your image with AI-powered editing</p>

              {/* Image Upload */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-foreground mb-2">Reference Image</label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label
                    htmlFor="image-upload"
                    className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-secondary/50 transition-colors"
                  >
                    {selectedImage ? (
                      <img
                        src={selectedImage || "/placeholder.svg"}
                        alt="Uploaded"
                        className="max-h-full max-w-full object-contain rounded-lg"
                      />
                    ) : (
                      <>
                        <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                        <span className="text-sm text-muted-foreground">Add Image</span>
                        <span className="text-xs text-muted-foreground">Max 50MB</span>
                      </>
                    )}
                  </label>
                </div>
              </div>

              {/* Prompt Input */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-foreground mb-2">Main Prompt</label>
                <Textarea
                  placeholder="A futuristic city powered by nano technology, golden hour lighting, ultra detailed..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-32 resize-none"
                />
              </div>

              <Button
                onClick={handleGenerate}
                disabled={isGenerating || !selectedImage || !prompt.trim()}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                size="lg"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Now
                  </>
                )}
              </Button>
              {error && (
                <p className="mt-2 text-sm text-destructive">{error}</p>
              )}
            </Card>

            {/* Output Gallery */}
            <Card className="p-6 border-2 border-border">
              <div className="mb-4 flex items-center gap-2">
                <div className="rounded-lg bg-secondary p-2">
                  <Upload className="h-5 w-5 text-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Output Gallery</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">Your ultra-fast AI creations appear here instantly</p>

              <div className="flex items-center justify-center h-80 border-2 border-dashed border-border rounded-lg bg-secondary/30 overflow-hidden">
                {isGenerating ? (
                  <div className="text-center">
                    <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
                    <p className="text-lg font-medium text-foreground mb-2">Generating your image...</p>
                    <p className="text-sm text-muted-foreground">This may take a few moments</p>
                  </div>
                ) : generatedImage ? (
                  <div className="w-full h-full flex items-center justify-center p-4">
                    <img
                      src={generatedImage}
                      alt="Generated result"
                      className="max-w-full max-h-full object-contain rounded-lg"
                    />
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="mb-4 text-6xl opacity-30">🖼️</div>
                    <p className="text-lg font-medium text-foreground mb-2">Ready for Instant generation</p>
                    <p className="text-sm text-muted-foreground">Enter your prompt and unleash the power</p>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
