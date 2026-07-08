import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-100 px-6 text-center">
      <h1 className="text-4xl font-bold text-slate-900">Page not found</h1>
      <Link className="font-semibold text-blue-600 hover:text-blue-700" to="/">
        Back to EstateHub
      </Link>
    </main>
  );
}
