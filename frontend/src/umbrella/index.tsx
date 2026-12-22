/* The only door to the design system. Screens import from here, never from @acko/* directly,
   so a new version of the packages is dealt with in this folder only. */
import { Alert } from '@acko/alert';
import { Avatar } from '@acko/avatar';
import { Badge, CounterBadge, type BadgeColor } from '@acko/badge';
import { Button, type ButtonProps } from '@acko/button';
import { Card } from '@acko/card';
import { Chip } from '@acko/chip';
import { Dialog } from '@acko/dialog';
import { Dropdown as AckoDropdown, type DropdownProps } from '@acko/dropdown';
import { Separator } from '@acko/separator';
import { Skeleton } from '@acko/skeleton';
import { TextInput as AckoTextInput, type TextInputProps } from '@acko/text-input';
import { Textarea } from '@acko/textarea';
import { Toast } from '@acko/toast';
import { ToggleGroup as AckoToggleGroup, ToggleGroupItem, type ToggleGroupProps } from '@acko/toggle';
import { Typography } from '@acko/typography';
import { createElement, useImperativeHandle, useRef, type Ref } from 'react';
import { icons } from './icons';
import './fonts.css';
import './acko.css';
import './missing-tokens.css';
import '../styles/tokens.css';
import './umbrella.css';

export { Alert, Avatar, Badge, Button, Card, Chip, CounterBadge, Dialog, Separator, Skeleton, Textarea, Toast, ToggleGroupItem, Typography, type BadgeColor };

/** A round button with only an icon. The words are its name for screen readers. On top of a picture, use `white`. */
export const IconButton = ({ icon, children, variant = 'ghost', ...props }: ButtonProps & { icon: IconName; children: string }) => (
  <Button variant={variant} iconOnly iconLeft={<Icon name={icon} />} {...props}>{children}</Button>
);
/** The design system's Button is always a button. A link that looks like one has to stay a link. */
export const LinkButton = ({ variant = 'white', size = 'md', fullWidth, iconLeft, children, ...props }: Pick<ButtonProps, 'size' | 'fullWidth' | 'iconLeft'> & { variant?: 'primary' | 'white' | 'link'; href: string; children: string }) => (
  <a className={`acko-button acko-button-${variant} acko-button-${size}${fullWidth ? ' acko-button-full-width' : ''}`} {...props}>
    <span className="acko-button-content">{iconLeft && <span className="acko-button-icon acko-button-icon-left">{iconLeft}</span>}<span className="acko-button-label">{children}</span></span>
  </a>
);

/** The design system's ref points at the outer box. inputRef gives the input itself, so it can be focused. */
export function TextInput({ inputRef, ...props }: TextInputProps & { inputRef?: Ref<HTMLInputElement> }) {
  const box = useRef<HTMLDivElement>(null);
  useImperativeHandle(inputRef, () => box.current!.querySelector('input')!, []);
  return <AckoTextInput ref={box} {...props} />;
}

/** A TextInput with the search icon and a clear button. Clearing keeps the cursor in the box. */
export function SearchInput({ value, onClear, inputRef, ...props }: Omit<TextInputProps, 'value'> & { value: string; onClear: () => void; inputRef?: Ref<HTMLInputElement> }) {
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(inputRef, () => input.current!, []);
  return (
    <div className="ig-search">
      <TextInput inputRef={input} type="search" leftIcon={<Icon name="Search" />} value={value} {...props} />
      {value && <IconButton icon="X" className="ig-search-clear" onClick={() => { onClear(); input.current?.focus(); }}>Clear search</IconButton>}
    </div>
  );
}

/** Icon Gen only ever picks one thing at a time. */
export const Dropdown = ({ onChange, ...props }: Omit<DropdownProps, 'onChange' | 'value'> & { value: string; onChange: (value: string) => void }) => (
  <AckoDropdown {...props} onChange={(value) => onChange(String(value))} />
);
export const ToggleGroup = ({ onValueChange, ...props }: Omit<ToggleGroupProps, 'type' | 'onValueChange'> & { onValueChange: (value: string) => void }) => (
  <AckoToggleGroup type="single" {...props} onValueChange={(value) => onValueChange(String(value))} />
);

export type IconName = keyof typeof icons;
export const Icon = ({ name, size = 20 }: { name: IconName; size?: 16 | 20 | 24 | 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {icons[name].map(([tag, attributes], i) => createElement(tag, { ...attributes, key: i }))}
  </svg>
);
