import React, { Fragment } from "react";

import type { Page } from "@/payload-types";

import { ArchiveBlock } from "@/blocks/ArchiveBlock/Component";
import { BannerBlock } from "@/blocks/Banner/Component";
import { BenefitsStripBlock } from "@/blocks/BenefitsStrip/Component";
import { CallToActionBlock } from "@/blocks/CallToAction/Component";
import { CarouselBlock } from "@/blocks/Carousel/Component";
import { ContentBlock } from "@/blocks/Content/Component";
import { EditorialFeatureBlock } from "@/blocks/EditorialFeature/Component";
import { FeaturedProductBlock } from "@/blocks/FeaturedProduct/Component";
import { FormBlock } from "@/blocks/Form/Component";
import { HowItWorksBlock } from "@/blocks/HowItWorks/Component";
import { LifestyleGalleryBlock } from "@/blocks/LifestyleGallery/Component";
import { MediaBlock } from "@/blocks/MediaBlock/Component";
import { ThreeItemGridBlock } from "@/blocks/ThreeItemGrid/Component";
import { WhatsIncludedBlock } from "@/blocks/WhatsIncluded/Component";

const blockComponents = {
  archive: ArchiveBlock,
  banner: BannerBlock,
  benefitsStrip: BenefitsStripBlock,
  carousel: CarouselBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  editorialFeature: EditorialFeatureBlock,
  featuredProduct: FeaturedProductBlock,
  formBlock: FormBlock,
  howItWorks: HowItWorksBlock,
  lifestyleGallery: LifestyleGalleryBlock,
  mediaBlock: MediaBlock,
  threeItemGrid: ThreeItemGridBlock,
  whatsIncluded: WhatsIncludedBlock,
};

export const RenderBlocks: React.FC<{
  blocks: Page["layout"];
}> = (props) => {
  const { blocks } = props;

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0;

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block;

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType];

            if (Block) {
              return (
                <div className="" key={index}>
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <Block {...block} disableInnerContainer />
                </div>
              );
            }
          }
          return null;
        })}
      </Fragment>
    );
  }

  return null;
};
