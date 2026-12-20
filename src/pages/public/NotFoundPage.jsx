import { Link } from 'react-router-dom';
import { Compass, Home } from 'lucide-react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Button } from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found');
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] dark:bg-[#0B1120]">
      <Navbar />
      <main className="mx-auto flex flex-1 max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
        <p className="font-mono text-sm font-bold text-blue-600 dark:text-blue-400">404</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          The page you’re looking for doesn’t exist or may have been moved.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/">
            <Button>
              <Home className="h-4 w-4" />
              Go Home
            </Button>
          </Link>
          <Link to="/explore">
            <Button variant="outline">
              <Compass className="h-4 w-4" />
              Explore Students
            </Button>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
