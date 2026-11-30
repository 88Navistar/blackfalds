import { book } from "./documents/book";
import { category } from "./documents/category";
import { person } from "./documents/person";
import { post } from "./documents/post";
import { resourcePage } from "./documents/resourcePage";
import { acknowledgement } from "./modules/acknowledgement";
import { books } from "./modules/books";
import { carouselOne } from "./modules/CarouselOne";
import { fullWidthImage } from "./modules/fullWidthImage";
import { heroBlock } from "./modules/heroBlock";
import { moduleBlock } from "./modules/moduleBlock";
import { storySection } from "./modules/storySection";
import { textWrapImage } from "./modules/textWrapImage";
import { blockContent } from "./objects/blockContent";
import { callToAction } from "./objects/callToAction";
import { citationMark } from "./objects/citationMark";
import { figure } from "./objects/figure";
import { figureGallery } from "./objects/figureGallery";
import { historicalFact } from "./objects/historicalFact";
import { indigenousTranslation } from "./objects/indigenousTranslation";
import { indigenousTranslationBlock } from "./objects/indigenousTranslationBlock";
import { infoSection } from "./objects/infoSection";
import { link } from "./objects/link";
import { source } from "./objects/source";
import { sourceGroup } from "./objects/sourceGroup";
import { storyContent } from "./objects/storyContent";
import { aboutPage } from "./singletons/aboutPage";
import { contactPage } from "./singletons/contactPage";
import { homePageSingleton } from "./singletons/homePageSingleton";
import { settings } from "./singletons/settings";
// Export an array of all the schema types.  This is used in the Sanity Studio configuration. https://www.sanity.io/docs/schema-types

export const schemaTypes = [
  // Singletons
  aboutPage,
  contactPage,
  settings,
  homePageSingleton,
  // Documents
  book,
  category,
  post,
  person,
  resourcePage,
  // Objects
  blockContent,
  citationMark,
  heroBlock,
  historicalFact,
  indigenousTranslation,
  indigenousTranslationBlock,
  infoSection,
  callToAction,
  link,
  source,
  sourceGroup,
  storyContent,
  figure,
  figureGallery,
  // Modules
  books,
  fullWidthImage,
  moduleBlock,
  textWrapImage,
  carouselOne,
  acknowledgement,
  storySection,
];
