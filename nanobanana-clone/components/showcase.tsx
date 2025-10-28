import { Card } from "@/components/ui/card"

const showcaseItems = [
  {
    title: "Portrait Enhancement",
    description: "Transform portraits with natural lighting and professional quality",
    image: "/professional-portrait-with-golden-hour-lighting.jpg",
  },
  {
    title: "Scene Transformation",
    description: "Change environments while preserving subject consistency",
    image: "/futuristic-neon-cityscape.png",
  },
  {
    title: "Style Transfer",
    description: "Apply artistic styles while maintaining character features",
    image: "/artistic-watercolor-painting-style.jpg",
  },
  {
    title: "Object Manipulation",
    description: "Add, remove, or modify objects with precision",
    image: "/modern-minimalist-product-photography.jpg",
  },
]

export function Showcase() {
  return (
    <section id="showcase" className="py-20 bg-secondary/30">
      <div className="container">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4 md:text-4xl">Showcase Gallery</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See what's possible with Nano Banana's advanced AI image editing capabilities
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {showcaseItems.map((item, index) => (
              <Card key={index} className="overflow-hidden group hover:shadow-xl transition-shadow">
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
