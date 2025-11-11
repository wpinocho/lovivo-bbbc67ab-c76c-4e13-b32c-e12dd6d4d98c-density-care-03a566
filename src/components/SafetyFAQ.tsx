import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Shield } from 'lucide-react';

const faqs = [
  {
    question: 'Is this treatment safe for daily use?',
    answer: 'Yes, our formula is dermatologist-tested and safe for twice-daily application. All ingredients are clinically proven and hypoallergenic. However, if you experience irritation, discontinue use and consult a healthcare professional.'
  },
  {
    question: 'Are there any side effects?',
    answer: 'Most users experience no side effects. In rare cases, mild scalp irritation or redness may occur during the first week as your skin adjusts. This typically resolves on its own. Discontinue use if symptoms persist.'
  },
  {
    question: 'Can I use this with other hair products?',
    answer: 'Yes, you can continue using your regular shampoo and conditioner. Apply our treatment to clean, dry scalp. Wait 2-4 hours before applying other leave-in products to allow maximum absorption.'
  },
  {
    question: 'How long before I see results?',
    answer: 'Most users notice initial improvements in hair texture and scalp health within 4-6 weeks. Visible density improvements typically appear at 8-12 weeks, with optimal results after 6 months of consistent use.'
  },
  {
    question: 'Is this suitable for all hair types?',
    answer: 'Yes, our formula is designed to work on all hair types and textures. It\'s equally effective for men and women experiencing thinning hair, regardless of ethnicity or hair structure.'
  },
  {
    question: 'What happens if I stop using it?',
    answer: 'Hair density improvements are maintained for several months after stopping. However, for sustained results, we recommend continued use or transitioning to a maintenance schedule (once daily application).'
  }
];

export const SafetyFAQ = () => {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center bg-primary/10 rounded-full px-4 py-2 mb-4">
            <Shield className="h-4 w-4 text-primary mr-2" />
            <span className="text-sm font-semibold text-primary">Safety & Transparency</span>
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Your safety and confidence are our priorities
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-card rounded-lg border border-border px-6"
            >
              <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-12 bg-primary/5 rounded-xl p-6 border border-primary/20 text-center">
          <p className="text-sm text-muted-foreground">
            Have more questions? Our clinical support team is available to help. 
            <span className="text-primary font-medium ml-1">Contact us anytime</span>
          </p>
        </div>
      </div>
    </section>
  );
};