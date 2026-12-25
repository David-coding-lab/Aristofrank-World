import Link from 'next/link';
import { SiteFooter } from '@/components/features/layout/SiteFooter';
import { SiteHeader } from '@/components/features/layout/SiteHeader';

interface LegalPlaceholderProps {
  title: string;
  message: string;
}

/** Simple public shell for legal pages whose final copy is still pending. */
export function LegalPlaceholder({ title, message }: LegalPlaceholderProps) {
  return (
    <div className="flex min-h-screen flex-col bg-primary text-white">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <article className="max-w-prose">
          <h1 className="font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-6 font-body text-base leading-relaxed text-sand sm:text-lg">{message}</p>
          <p className="mt-4 font-body text-base leading-relaxed text-sand sm:text-lg">
            For questions in the meantime, please{' '}
            <Link
              href="/contact-us"
              className="font-semibold text-accent underline-offset-2 hover:underline"
            >
              contact us
            </Link>
            .
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
