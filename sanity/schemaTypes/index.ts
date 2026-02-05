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
import post from './post'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [product, category, productPage, collection, post, textBlock, heroImage, twoColumn, mosaicGallery, quote],
}
