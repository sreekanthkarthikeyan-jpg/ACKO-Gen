import type { ReactNode, Ref } from 'react';
import { IconImage } from '../library/IconImage';
import type { LibraryIcon } from '../library/library';
import { Typography } from '../umbrella';

interface Props { title: string; words: string; /** Up to three approved icons for the picture. Empty tiles without them. */ icons?: LibraryIcon[]; as?: 'h1' | 'h2'; headRef?: Ref<HTMLDivElement>; children?: ReactNode }

/** Nothing to show yet: a picture, one line on why, and what to do next, in the middle of the page. */
export const EmptyState = ({ title, words, icons = [], as = 'h2', headRef, children }: Props) => (
  <div className="ig-nothing">
    <div className="ig-fan" aria-hidden="true">{[1, 0, 2].map((i) => <span key={i} className="ig-tile">{icons[i] && <IconImage icon={icons[i]} eager />}</span>)}</div>
    <div ref={headRef} tabIndex={headRef ? -1 : undefined}><Typography textStyle="heading-lg" as={as}>{title}</Typography></div>
    <Typography textStyle="body-lg-regular" color="secondary">{words}</Typography>
    {children && <div className="ig-nothing-actions">{children}</div>}
  </div>
);
