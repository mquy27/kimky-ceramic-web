import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId } from '../env'

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token: process.env.SANITY_API_READ_TOKEN, // server-only (no NEXT_PUBLIC_); needed once the dataset is private
  useCdn: !process.env.SANITY_API_READ_TOKEN, // CDN does not serve private data
})
