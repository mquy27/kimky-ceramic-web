import { type SchemaTypeDefinition } from 'sanity'
import product from './product'
import category from './category'
import productPage from './productPage'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [product, category, productPage],
}
