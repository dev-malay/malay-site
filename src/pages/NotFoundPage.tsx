import { Link } from 'react-router-dom';
import { usePageTitle } from '@/lib/usePageTitle';

export default function NotFoundPage() {
  usePageTitle('404 · malay');

  return (
    <div className="overflow-x-clip">
      <main className="column-lines mx-auto flex min-h-svh max-w-[43.75rem] flex-col bg-background px-4 pt-12 sm:pt-16">
        <div className="flex flex-1 flex-col justify-center py-10">
          <p className="font-mono text-xs text-faint">404</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
            Page not found
          </h1>
          <p className="mt-2">
            The page you're looking for doesn't exist or has moved.
          </p>
          <p className="mt-4">
            <Link
              to="/"
              className="font-mono text-xs text-muted underline decoration-line underline-offset-4 transition-colors hover:text-foreground hover:decoration-faint"
            >
              back to home
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
