import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-900 text-zinc-500 text-sm py-12">
      <div className="container mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-lg font-black tracking-wider text-white">
            REV<span className="text-amber-500">EX</span>
          </span>
          <p className="text-xs mt-1 text-zinc-600">© {new Date().getFullYear()} Revex. All Rights Reserved.</p>
        </div>
        <div className="flex space-x-6 text-xs uppercase tracking-wider font-semibold">
          <Link href="#" className="hover:text-white transition-colors">Terms</Link>
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-white transition-colors">Contact Support</Link>
        </div>
      </div>
    </footer>
  );
}