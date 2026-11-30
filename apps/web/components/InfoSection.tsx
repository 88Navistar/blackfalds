import CustomPortableText from "@/components/PortableText";
import type { InfoSection } from "@/sanity.types";

interface InfoProps {
  block: InfoSection;
  index: number;
}

export default function Info({ block }: InfoProps) {
  return (
    <div className="container my-12">
      <div className="max-w-3xl">
        {block.heading ? (
          <h2 className="text-2xl font-bold md:text-3xl lg:text-4xl">
            {block.heading}
          </h2>
        ) : null}
        {block.subheading ? (
          <span className="mt-4 mb-8 block text-lg font-light text-gray-900/70 uppercase">
            {block.subheading}
          </span>
        ) : null}
        <div className="mt-4">
          {block.content?.length ? (
            <CustomPortableText value={block.content} />
          ) : null}
        </div>
      </div>
    </div>
  );
}
