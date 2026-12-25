import type { Metadata } from 'next';
import { LegalPlaceholder } from '@/components/features/legal/LegalPlaceholder';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Terms of Service',
  description:
    'Review the terms and conditions that govern your use of the Aristofrank World website, our creative services, and all site content.',
  path: '/terms',
});

export default function TermsOfServicePage() {
  return (
    <LegalPlaceholder
      title="Terms of Service"
      message="Our Terms of Service are being finalized and will be published here soon."
    />
  );
}
