import { Segmented } from '../shell/Segmented';
import { Dropdown, Typography } from '../umbrella';
import { callNames, hasBadge, type Ref } from './plan';
import { BADGES, COUNTS, DIRECTIONS, FRAMINGS, PEOPLE, RIMS, type Choices, type Settings } from './request';

interface Props { settings: Settings; refs: Ref[]; extra: Ref[]; onSettings: (settings: Settings) => void }

/** Every setting at once, two in a row, so nothing is folded away and the form fits on the screen. */
export function SettingRows({ settings, refs, extra, onSettings }: Props) {
  const pick = <K extends keyof Settings>(key: K, label: string, choices: Choices<Settings[K]>) => (
    <Dropdown size="sm" label={label} value={`${settings[key]}`} options={choices.map(([value, text]) => ({ value: `${value}`, label: text }))}
      onChange={(next) => onSettings({ ...settings, [key]: choices.find(([value]) => `${value}` === next)![0] })} />
  );
  const mains: Choices<Settings['main']> = [[0, 'Auto'], ...callNames(refs).map((name, i) => [(i + 1) as 1 | 2, name] as const)];

  return (
    <section className="ig-settings" aria-label="Settings">
      {pick('direction', 'Direction', DIRECTIONS)}
      <div className="ig-setting">
        <Typography textStyle="body-md-medium" as="span">Images</Typography>
        <Segmented stretch label="Number of images" options={COUNTS} value={`${settings.count}`}
          onChange={(v) => onSettings({ ...settings, count: Number(v) as Settings['count'] })} />
      </div>
      {pick('framing', 'Framing', FRAMINGS)}
      {pick('rim', 'Rim light', RIMS)}
      {pick('people', 'People', PEOPLE)}
      {refs.length === 2 && pick('main', 'Main object', mains)}
      {hasBadge([...refs, ...extra]) && pick('badge', 'Badge size', BADGES)}
    </section>
  );
}
