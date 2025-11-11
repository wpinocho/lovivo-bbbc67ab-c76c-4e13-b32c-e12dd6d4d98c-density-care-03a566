import { CheckCircle2 } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Apply to Scalp',
    description: 'Use the precision applicator to apply serum directly to thinning areas twice daily'
  },
  {
    number: '02',
    title: 'Massage Gently',
    description: 'Massage product into scalp for 60 seconds to enhance absorption and circulation'
  },
  {
    number: '03',
    title: 'Track Progress',
    description: 'Take monthly photos to document your hair density journey over 3-6 months'
  }
];

export const HowToGuide = () => {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            How to Use
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Follow these simple steps for optimal results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl p-8 border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <span className="text-5xl font-bold text-primary/20">
                  {step.number}
                </span>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-primary/10 rounded-xl p-6 border border-primary/20">
          <div className="flex items-start space-x-3">
            <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-foreground mb-1">
                Consistency is Key
              </h4>
              <p className="text-muted-foreground text-sm">
                For best results, use twice daily without skipping applications. Most users see visible improvements within 8-12 weeks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};