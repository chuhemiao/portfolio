import SiteDocument, { metadata as baseMetadata } from '@/components/site-document';
import { localizedLayoutMetadata } from '@/lib/localized-metadata';
export const metadata = localizedLayoutMetadata('en', baseMetadata);
export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
