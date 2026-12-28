import { ArrowRight } from 'lucide-react';
import { homeHash, shopHash } from '../utils/router';

interface NotFoundPageProps {
  message?: string;
}

export function NotFoundPage({
  message = "The page you're looking for doesn't exist or has moved.",
}: NotFoundPageProps) {
  return (
    <section className="mx-auto flex max-w-[640px] flex-col items-center px-4 py-20 text-center">
      <p className="text-xs font-bold tracking-[0.2em] text-[#9D6F22] uppercase">404</p>
      <h1 className="mt-2 font-editorial text-4xl font-bold text-[#011E50]">
        Page not found
      </h1>
      <p className="mt-3 text-sm text-[#4A5975]">{message}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <a
          href={homeHash()}
          className="rounded-full border border-[#011E50] px-6 py-2.5 text-sm font-semibold text-[#011E50] hover:bg-[#F3E5C8]"
        >
          Go Home
        </a>
        <a
          href={shopHash('all')}
          className="inline-flex items-center gap-2 rounded-full bg-[#011E50] px-6 py-2.5 text-sm font-semibold text-[#FDF6E9] hover:bg-[#0B2D6D]"
        >
          <span>Shop All Products</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
