import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  useEffect(() => {
    document.title = '404 Page Not Found | Nitish Kumar';
  }, []);

  return (
    <main id="main-content" className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="text-center">
        <p className="font-mono text-sm font-semibold text-accent">404</p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-ink sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-muted">
          The page or project route you requested does not exist.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-400"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
}
