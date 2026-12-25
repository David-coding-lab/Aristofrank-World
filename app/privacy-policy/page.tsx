import type { Metadata } from 'next';
import { LegalPlaceholder } from '@/components/features/legal/LegalPlaceholder';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'Review how Aristofrank World collects, uses, and protects your personal information across our website and online services.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPlaceholder
      title="Privacy Policy"
      message="Our Privacy Policy is being finalized and will be published here soon."
    />
  );
}
