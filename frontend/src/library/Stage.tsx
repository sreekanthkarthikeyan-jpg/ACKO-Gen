import { useState, type ReactNode } from 'react';
import { IconButton } from '../umbrella';

/** The large image place. The button in its corner shows the icon on a dark screen. */
export function Stage({ className = '', from, children }: { className?: string; from?: string; children: ReactNode }) {
  const [dark, setDark] = useState(false);
  return (
    <div className={`ig-stage ${className}${dark ? ' is-dark' : ''}`} data-from={from}>
      {children}
      <IconButton icon={dark ? 'Sun' : 'Moon'} variant="white" className="ig-stage-dark" title={dark ? 'Light background' : 'Dark background'} onClick={() => setDark(!dark)}>{dark ? 'Light background' : 'Dark background'}</IconButton>
    </div>
  );
}
