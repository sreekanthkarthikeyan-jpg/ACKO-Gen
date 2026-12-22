import { Skeleton, Typography } from '../umbrella';

/** Holds the place of a grid of icons while it loads. Still, because only an icon being made may move. */
export function LoadingGrid({ title, large = false }: { title: string; large?: boolean }) {
  return (
    <section className="ig-section" aria-busy="true">
      <div className="ig-section-head" role="status"><Typography textStyle="heading-lg" as="h2">{title}</Typography></div>
      <ul className={large ? 'ig-grid ig-grid-large' : 'ig-grid'} aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => <li key={i}><Skeleton variant="rounded" height="auto" animation="none" className="ig-loading-tile" /></li>)}
      </ul>
    </section>
  );
}
