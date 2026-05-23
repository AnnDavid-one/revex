import Header from "@/components/marketing/Header";
import Hero from "@/components/marketing/Hero";
import PathSelection from "@/components/marketing/PathSelection";
import Footer from "@/components/marketing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 antialiased selection:bg-amber-500 selection:text-black">
      <Header />
      <main>
        <Hero />
        <PathSelection />
      </main>
      <Footer />
    </div>
  );
}