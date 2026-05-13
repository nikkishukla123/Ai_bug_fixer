import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <div className="text-center">
        <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">404</p>
        <h1 className="mt-3 text-3xl font-semibold">Page not found</h1>
        <Link className="mt-6 inline-flex rounded bg-cyan-400 px-4 py-2 font-medium text-slate-950" to="/app">
          Back to app
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
