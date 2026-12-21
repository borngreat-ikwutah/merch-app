import { Link } from "@tanstack/react-router";

export function NotFoundComponent() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-sm font-semibold tracking-widest text-gray-500 uppercase">
        404
      </p>
      <h1 className="text-3xl font-bold tracking-tight text-black">
        Page not found
      </h1>
      <p className="max-w-md text-gray-600">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Link
        to="/"
        className="mt-2 rounded-md bg-black px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
      >
        Back to home
      </Link>
    </div>
  );
}
