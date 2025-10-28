import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How does Nano Banana compare to other AI image editors?",
    answer:
      "Nano Banana uses advanced AI models that outperform competitors like Flux Kontext in character consistency and scene preservation. Our natural language processing allows for more intuitive editing with better results.",
  },
  {
    question: "What image formats are supported?",
    answer:
      "We support all major image formats including JPG, PNG, WebP, and HEIC. Maximum file size is 50MB per image.",
  },
  {
    question: "How long does it take to process an image?",
    answer:
      "Most edits are completed in 5-15 seconds depending on complexity. Our optimized infrastructure ensures fast processing times without compromising quality.",
  },
  {
    question: "Can I use Nano Banana for commercial projects?",
    answer:
      "Yes! All images generated with Nano Banana can be used for commercial purposes. Check our pricing page for details on commercial licensing.",
  },
  {
    question: "Is there a free trial available?",
    answer: "Yes, new users get 10 free credits to try out Nano Banana. No credit card required to start.",
  },
  {
    question: "What makes the character consistency so good?",
    answer:
      "Our proprietary AI model is specifically trained on character preservation across multiple edits. It understands facial features, body proportions, and style elements to maintain consistency.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-20 bg-secondary/30">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4 md:text-4xl">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">Everything you need to know about Nano Banana</p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-foreground font-medium">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
