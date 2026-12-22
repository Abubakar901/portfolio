import Link from "next/link";

const NotFound = () => {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <h1 className="text-7xl font-bold text-brand">404</h1>

      <h2 className="text-2xl font-semibold text-heading mt-4">
        Page not found
      </h2>

      <p className="text-subheading mt-2">
        The page you're looking for doesn't exist.
      </p>

      <Link
        href="/"
        className="mt-6 rounded-md bg-brand px-5 py-2 text-heading"
      >
        Back to Home
      </Link>
    </main>
  );
};

export default NotFound;