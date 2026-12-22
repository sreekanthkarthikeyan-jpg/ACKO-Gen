import { ToggleGroup, ToggleGroupItem } from '../umbrella';

interface Props<T extends string> { label: string; options: readonly T[]; value: T; onChange: (value: T) => void; text?: (option: T) => string; /** Fills its place, for a narrow panel. */ stretch?: boolean }

/** One choice out of a few. Pressing the chosen one again keeps it, because there is always a choice. */
export function Segmented<T extends string>({ label, options, value, onChange, text = (option) => option, stretch = false }: Props<T>) {
  return (
    <ToggleGroup size={stretch ? 'md' : 'lg'} stretch={stretch} className={stretch ? undefined : 'ig-segments'} aria-label={label} value={value} onValueChange={(next) => { if (next) onChange(next as T); }}>
      {options.map((option) => <ToggleGroupItem key={option} value={option}>{text(option)}</ToggleGroupItem>)}
    </ToggleGroup>
  );
}
