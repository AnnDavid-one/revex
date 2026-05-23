import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const paths = [
  {
    title: "Individual Operator",
    tagline: "Start a Business",
    description: "Perfect for independent contractors entering the industrial cleaning landscape with highly agile equipment setups.",
    cta: "Get Started"
  },
  {
    title: "Small Business Operator",
    tagline: "Revenue Expansion",
    description: "Expand your current fleet operations, add high-margin dry ice cleaning nodes, and scale local contracts.",
    cta: "Expand Now"
  },
  {
    title: "Major Enterprise Operator",
    tagline: "Downtime Elimination",
    description: "In-plant continuous integrations designed for high-risk, high-volume automated clean cycles.",
    cta: "View Enterprise Solutions"
  }
];

export default function PathSelection() {
  return (
    // Switched section background to pure black to give breathing room to the ash components
    <section id="path" className="bg-black py-24 text-white border-b border-zinc-900">
      <div className="container mx-auto px-4 sm:px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
            Select Your <span className="text-amber-500">Path</span>
          </h2>
          <p className="text-zinc-500 text-sm font-medium">
            Tailored dynamic systems engineered for every scale of industry output.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {paths.map((path, idx) => (
            <Card 
              key={idx} 
              className="group relative bg-zinc-900/40 backdrop-blur-sm border-zinc-800/80 text-white flex flex-col justify-between rounded-lg overflow-hidden transition-all duration-300 hover:border-amber-500/30 hover:shadow-xl hover:shadow-amber-500/[0.02]"
            >
              {/* Top Subtle Color Accent on Hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Header block with clean, premium layout spacing */}
              <CardHeader className="p-6 pb-4 space-y-1.5 border-b border-zinc-800/50 bg-gradient-to-b from-zinc-800/10 to-transparent">
                <CardTitle className="uppercase tracking-wide font-black text-lg text-zinc-100 group-hover:text-white transition-colors">
                  {path.title}
                </CardTitle>
                <span className="text-[11px] uppercase font-bold tracking-widest text-amber-500 block">
                  {path.tagline}
                </span>
              </CardHeader>
              
              {/* Smooth text treatment */}
              <CardContent className="p-6 pt-5">
                <p className="text-zinc-400 text-sm leading-relaxed font-light">
                  {path.description}
                </p>
              </CardContent>
              
              {/* Clean, custom brand action buttons */}
              <CardFooter className="p-6 py-4">
                <Button 
                  className="w-full h-11 py-2 bg-zinc-800/80 text-zinc-200 hover:bg-amber-600 hover:text-black border border-zinc-700/60 hover:border-amber-600 font-bold uppercase tracking-wider transition-all duration-200 rounded-md text-xs"
                >
                  {path.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}