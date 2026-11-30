import Link from "next/link";

interface CitationProps {
  children: React.ReactNode;
  value: {
    _type: "citation";
    _key: string;
    citation: {
      _id: string;
      citationNumber: number;
      title: string;
    };
  };
}

export function Citation({ value, children }: CitationProps) {
  return (
    <span className="group inline-flex items-baseline">
      {children}
      <Link
        className="ml-0.5 text-sm text-stone-500 hover:text-stone-800 dark:hover:text-stone-300"
        href={`/resources/mural-sources#citation-${value.citation._id}`}
      >
        [{value.citation.citationNumber}]
      </Link>
    </span>
  );
}
