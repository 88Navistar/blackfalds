import type { ComponentProps } from "react";

import { ContainerMD } from "@/components/ContainerMD";
import CustomPortableText from "@/components/PortableText";

type PortableTextValue = ComponentProps<typeof CustomPortableText>["value"];

export default function Acknowledgement({
  content,
}: {
  content?: PortableTextValue | null;
}) {
  if (!content) {
    return null;
  }
  return (
    <ContainerMD className="bg-gold-100 dark:bg-gold-900 mb-4 rounded-lg p-4 md:p-8">
      <CustomPortableText value={content} />
    </ContainerMD>
  );
}
