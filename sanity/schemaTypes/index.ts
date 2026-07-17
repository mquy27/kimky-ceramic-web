import { type SchemaTypeDefinition } from 'sanity'
import product from './product'
import category from './category'
import productPage from './productPage'
import collection from './collection'
import textBlock from './sections/textBlock'
import heroImage from './sections/heroImage'
import twoColumn from './sections/twoCollumn'
import mosaicGallery from './sections/mosaicGallery'
import quote from './sections/quote'
import services from './sections/services'
import timeLine from './sections/timeLine'
import faqBlock from './sections/faqBlock'
import tableBlock from './sections/tableBlock'
import contentGallery from './sections/contentGallery'
import formBlock from './sections/formBlock'
import post from './post'

// Home Page Schemas
import homePage from './homePage'
import homeHero from './homeBlocks/homeHero'
import homeBanner from './homeBlocks/homeBanner'
import homeMagazine from './homeBlocks/homeMagazine'
import homeSplitBanner from './homeBlocks/homeSplitBanner'

// Global settings
import footerSettings from './global/footer'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    product, category, productPage, collection, post,
    textBlock, heroImage, twoColumn, mosaicGallery, quote,
    services, timeLine, faqBlock, tableBlock, contentGallery, formBlock,
    homePage, homeHero, homeBanner, homeMagazine, homeSplitBanner,
    footerSettings
  ],
}
