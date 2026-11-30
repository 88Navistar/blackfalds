import { ContainerMD } from "./ContainerMD";
import HistoricalFact from "./HistoricalFact";

interface TimelineProps {
  historicalFacts: {
    year: number;
    title: string;
    snippet: string;
  }[];
}

export default function HistoricalTimeline({ historicalFacts }: TimelineProps) {
  // Sort facts by year
  const sortedFacts = [...historicalFacts].sort((a, b) => a.year - b.year);

  return (
    <ContainerMD>
      <div className="relative max-w-prose space-y-4 py-8">
        <h2 className="font-headings text-fluid-2xl md:text-fluid-3xl mb-8 font-bold">
          Historical Notes
        </h2>
        {sortedFacts.map((fact) => (
          <HistoricalFact fact={fact} key={fact.year + fact.title} />
        ))}
      </div>
    </ContainerMD>
  );
}
