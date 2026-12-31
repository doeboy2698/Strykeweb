import Link from "next/link";

export function DemoBanner({
  name,
  kind,
}: {
  name: string;
  kind: string;
}) {
  return (
    <div className="border-b border-amber-200 bg-amber-50 text-amber-950">
      <div className="mx-auto flex w-[min(1120px,calc(100%-1.5rem))] flex-col gap-2 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>
          <strong>Concept demo.</strong> {name} is a sample {kind} showcase by
          StrykeWeb, not a real business.
        </p>
        <Link
          href="/#work"
          className="font-semibold underline underline-offset-2 hover:no-underline"
        >
          Back to StrykeWeb
        </Link>
      </div>
    </div>
  );
}
