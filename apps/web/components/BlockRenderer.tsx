import React from "react";

import Cta from "@/components/Cta";
import Info from "@/components/InfoSection";
import SourceGroup from "@/components/SourceGroup";
import { dataAttr } from "@/sanity/lib/utils";

import IndigenousTranslationBlock from "./IndigenousTranslationBlock";

// Each block component takes its own block type (CallToAction, InfoSection,
// ...), which this map can't express without casts at every call site.
// biome-ignore lint/suspicious/noExplicitAny: heterogeneous component map
type BlockComponent = React.FC<any>;

interface BlockType {
  _key: string;
  _type: string;
}

interface BlockProps {
  block: BlockType;
  index: number;
  pageId: string;
  pageType: string;
}

const Blocks: Record<string, BlockComponent> = {
  callToAction: Cta,
  infoSection: Info,
  sourceGroup: SourceGroup,
  indigenousTranslationBlock: IndigenousTranslationBlock,
};

/**
 * Used by the <PageBuilder>, this component renders a the component that matches the block type.
 */
export default function BlockRenderer({
  block,
  index,
  pageId,
  pageType,
}: BlockProps) {
  // Block does exist
  if (typeof Blocks[block._type] !== "undefined") {
    return (
      <div
        data-sanity={dataAttr({
          id: pageId,
          type: pageType,
          path: `pageBuilder[_key=="${block._key}"]`,
        }).toString()}
        key={block._key}
      >
        {React.createElement(Blocks[block._type], {
          key: block._key,
          block,
          index,
        })}
      </div>
    );
  }
  // Block doesn't exist yet
  return React.createElement(
    () => (
      <div className="w-full rounded-sm bg-gray-100 p-20 text-center text-gray-500">
        A &ldquo;{block._type}&rdquo; block hasn&apos;t been created
      </div>
    ),
    { key: block._key }
  );
}
