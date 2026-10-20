import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-3">
      <h1 className="font-heading text-2xl font-bold">Page not found</h1>
      <Link href="/" className="text-primary underline-offset-4 hover:underline">
        Back to Campvia
      </Link>
    </div>
  );
}
