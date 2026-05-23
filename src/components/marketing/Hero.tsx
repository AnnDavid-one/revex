import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative bg-zinc-950 text-white py-24 lg:py-32 overflow-hidden border-b border-zinc-900">
      {/* Subtle Background Pattern Mesh Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f23_1px,transparent_1px),linear-gradient(to_bottom,#1f1f23_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />

      <div className="container relative mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center">
        {/* Headings */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-tight">
            Reducing <span className="text-amber-500">Downtime</span> <br />
            Creates <span className="text-amber-500">Revenue</span> With <br />
            Industrial Dry Ice Blasting.
          </h1>
          <p className="text-zinc-400 text-lg max-w-xl mx-auto lg:mx-0 font-light">
            Odorless. Eco-Friendly. Safe on Electrical Components. Cut down maintenance times by up to 75% without toxic chemical solvents.
          </p>
        </div>

        {/* Stacked Right Side Call to Actions */}
        <div className="lg:col-span-5 flex flex-col space-y-4 max-w-md mx-auto w-full">
          <Button size="lg" className="bg-amber-600 hover:bg-amber-500 text-white font-bold tracking-wider uppercase h-14 rounded-none border-b-4 border-amber-800">
           What is Dry Ice Blasting?
          </Button>
          <Button size="lg" variant="outline" className="border-zinc-700 bg-zinc-900/50 text-white hover:bg-zinc-800 hover:text-white font-bold tracking-wider uppercase h-14 rounded-none">
            See My Revenue Potential 
          </Button>
          <Button size="lg" variant="outline" className="border-zinc-700 bg-zinc-900/50 text-white hover:bg-zinc-800 hover:text-white font-bold tracking-wider uppercase h-14 rounded-none">
           Finance My Startup
          </Button>
        </div>
      </div>
    </section>
  );
}