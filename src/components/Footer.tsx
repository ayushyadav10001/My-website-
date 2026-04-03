export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="container mx-auto px-6 text-center">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Ayush Yadav. Built with React & Tailwind CSS.
        </p>
        <p className="mt-2 text-slate-600 text-xs italic">
          "Building my future in tech, one step at a time."
        </p>
      </div>
    </footer>
  );
}
