import type { Metadata } from 'next';
import WebsiteDevelopmentPage, { metadata as serviceMetadata } from '../services/custom-software-product-engineering/page';

export const metadata: Metadata = serviceMetadata;

export default function Page() {
  return <WebsiteDevelopmentPage />;
}
