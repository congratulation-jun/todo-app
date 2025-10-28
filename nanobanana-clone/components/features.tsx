import { Sparkles, ImageIcon, Zap } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Advanced AI Model",
    description: "Powered by cutting-edge AI technology that understands context and preserves image quality.",
  },
  {
    icon: ImageIcon,
    title: "Character Consistency",
    description: "Maintain character features and style across multiple edits with unparalleled accuracy.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Get your edited images in seconds, not minutes. Optimized for speed and quality.",
  },
]

export function Features() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 rounded-xl bg-card border border-border hover:shadow-lg transition-shadow"
              >
                <div className="mb-4 rounded-full bg-primary/10 p-3">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
