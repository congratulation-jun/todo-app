import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Digital Artist",
    content:
      "Nano Banana has completely transformed my workflow. The character consistency is unmatched, and the speed is incredible. I can iterate on ideas faster than ever before.",
    rating: 5,
    avatar: "/professional-woman-portrait.png",
  },
  {
    name: "Marcus Rodriguez",
    role: "Content Creator",
    content:
      "The natural language processing is mind-blowing. I just describe what I want, and it delivers exactly that. No more complex tools or steep learning curves.",
    rating: 5,
    avatar: "/professional-man-portrait.png",
  },
  {
    name: "Emily Watson",
    role: "Marketing Director",
    content:
      "We use Nano Banana for all our campaign visuals now. The quality is consistently high, and it saves us hours of editing time. Absolutely worth it!",
    rating: 5,
    avatar: "/confident-businesswoman.png",
  },
]

export function Testimonials() {
  return (
    <section className="py-20">
      <div className="container">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4 md:text-4xl">What Users Say</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of creators who trust Nano Banana for their image editing needs
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
