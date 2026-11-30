import type { StegaBranded } from "@sanity/client/stega";
import { useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { GetResourcePageQueryResult } from "@/sanity.types";

type PageBuilderBlock = NonNullable<
  NonNullable<GetResourcePageQueryResult>["pageBuilder"]
>[number];

interface SourceGroupProps {
  block: StegaBranded<Extract<PageBuilderBlock, { _type: "sourceGroup" }>>;
  index: number;
}

// Full class names, so Tailwind generates them. "!" lets the tint win over the
// row's striped background.
const HIGHLIGHT = ["bg-lime-900/15!", "dark:bg-gold-200/15!"];

export default function SourceGroup({ block }: SourceGroupProps) {
  useEffect(() => {
    // Citation links point at #citation-<id>; scroll to and highlight that row.
    const { hash } = window.location;
    if (hash) {
      const element = document.querySelector<HTMLElement>(
        `#${CSS.escape(hash.slice(1))}`
      );
      if (element) {
        // Scroll to the element with a slight delay to ensure rendering
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
          // Briefly tint the row so the reader sees where they landed.
          element.classList.add(...HIGHLIGHT);
          setTimeout(() => {
            element.classList.remove(...HIGHLIGHT);
          }, 2000);
        }, 100);
      }
    }
  }, []);

  return (
    <div className="rounded-md border">
      <Table className="[&_tr]:hover:!bg-transparent [&_tr:hover]:bg-transparent">
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Citation #</TableHead>
            <TableHead>Source</TableHead>
            <TableHead className="hidden md:table-cell">Author</TableHead>
            <TableHead className="hidden lg:table-cell">Details</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {(block.sources ?? []).filter(Boolean).map((source, index) => (
            <TableRow
              className={`${index % 2 === 0 ? "bg-muted/50" : "bg-background"} transition-colors duration-300`}
              id={`citation-${source._id}`}
              key={source._id}
            >
              <TableCell className="font-medium">
                <sup>[{source.citationNumber}]</sup>
              </TableCell>
              <TableCell className="">
                <div className="space-y-1">
                  <div className="font-medium">{source.title}</div>
                  <div className="text-sm text-stone-400 md:hidden">
                    {source.author}
                  </div>
                  <div className="text-sm text-stone-400 lg:hidden">
                    {source.publicationDetails}
                  </div>
                </div>
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {source.author}
              </TableCell>
              <TableCell className="hidden lg:table-cell">
                {source.publicationDetails}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
