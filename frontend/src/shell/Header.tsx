import { useEffect, useRef, useState } from 'react';
import type { Session } from '../api/client';
import { Button, Card, CounterBadge, Icon, Typography } from '../umbrella';
import { focusHeading } from './focus';
import { Person } from './Person';
import { href, moveOn, type Route } from './route';

export const TITLES: Record<Route, string> = { library: 'Library', create: 'Create', works: 'My works', review: 'Review' };
const TABS: { route: Route; label: string }[] = [
  { route: 'library', label: TITLES.library },
  { route: 'create', label: TITLES.create },
  { route: 'works', label: TITLES.works },
];

export function Header({ route, session, toFix, toReview, onSignOut }: { route: Route; session: Session; toFix: number; toReview: number; onSignOut: () => void }) {
  const tabs = session.reviewer ? [...TABS, { route: 'review' as const, label: TITLES.review }] : TABS;
  return (
    <header className="ig-header">
      <Button variant="white" className="ig-skip" onClick={() => focusHeading(document.querySelector('main'))}>Skip to content</Button>
      <a className="ig-brand" href={href('library')}><img src="/icongen/brand/logo-512.png" alt="" width={32} height={32} /><Typography textStyle="heading-lg" as="span">Icon Gen</Typography></a>
      <nav className="ig-tabs" aria-label="Icon Gen">
        {tabs.map((tab) => (
          <a key={tab.route} className="ig-tab" href={href(tab.route)} onClick={route === tab.route ? undefined : moveOn} aria-current={route === tab.route ? 'page' : undefined}>
            {tab.label}
            {tab.route === 'works' && toFix > 0 && <Count count={toFix} meaning={toFix === 1 ? 'needs changes' : 'need changes'} />}
            {tab.route === 'review' && toReview > 0 && <Count count={toReview} meaning="to review" />}
          </a>
        ))}
      </nav>
      <Account email={session.email} onSignOut={onSignOut} />
    </header>
  );
}

const Count = ({ count, meaning }: { count: number; meaning: string }) => (
  <><CounterBadge count={count} color="purple" size="md" /><span className="ig-hidden">{meaning}</span></>
);

function Account({ email, onSignOut }: { email: string; onSignOut: () => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <div className="ig-account" ref={box}>
      <button ref={button} type="button" className="ig-account-button" aria-expanded={open} aria-controls={open ? 'ig-account-panel' : undefined}
        aria-label={`Account, ${email}`} onClick={() => setOpen(!open)}>
        <Person email={email} />
      </button>
      {open && (
        <div className="ig-account-panel" id="ig-account-panel"><Card>
          <Typography textStyle="body-md-regular" color="secondary" className="ig-break">{email}</Typography>
          <Button variant="white" fullWidth iconLeft={<Icon name="LogOut" />} onClick={onSignOut}>Sign out</Button>
        </Card></div>
      )}
    </div>
  );
}
