import { ContainerMD } from "@/components/ContainerMD";
import CustomPortableText from "@/components/PortableText";

export default function Acknowledgement({ content }: { content: any }) {
  return (
    <ContainerMD className="bg-gold-100 dark:bg-gold-900 mb-4 rounded-lg p-4 md:p-8">
      <CustomPortableText value={content} />
    </ContainerMD>
  );
}
