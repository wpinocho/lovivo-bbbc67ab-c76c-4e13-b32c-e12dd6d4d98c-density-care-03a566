import { TrendingUp } from 'lucide-react';

export const BeforeAfter = () => {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center bg-primary/10 rounded-full px-4 py-2 mb-4">
            <TrendingUp className="h-4 w-4 text-primary mr-2" />
            <span className="text-sm font-semibold text-primary">Clinical Results</span>
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Real Results from Real People
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Clinical studies show significant improvement in hair density after 3-6 months of consistent use
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-card rounded-xl p-6 border border-border">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">87%</div>
              <p className="text-muted-foreground">
                Reported improved hair density
              </p>
            </div>
          </div>

          <div className="bg-card rounded-xl p-6 border border-border">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">92%</div>
              <p className="text-muted-foreground">
                Would recommend to others
              </p>
            </div>
          </div>

          <div className="bg-card rounded-xl p-6 border border-border">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">8-12</div>
              <p className="text-muted-foreground">
                Weeks to visible results
              </p>
            </div>
          </div>
        </div>

        <div className="bg-muted/50 rounded-xl p-8 text-center border border-border">
          <p className="text-sm text-muted-foreground italic">
            "Individual results may vary. Based on a clinical study of 200 participants using the product twice daily for 6 months. Always consult with a healthcare professional before starting any new treatment."
          </p>
        </div>
      </div>
    </section>
  );
};