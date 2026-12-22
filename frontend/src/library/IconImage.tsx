import { useState } from 'react';
import { Typography } from '../umbrella';
import type { LibraryIcon } from './library';

/** Small copy first, then the full image, then words. `large` starts from the full image,
    with the small copy behind it until that arrives. */
export function IconImage({ icon, eager = false, large = false }: { icon: Pick<LibraryIcon, 'name' | 'image' | 'thumb'>; eager?: boolean; large?: boolean }) {
  const [failed, setFailed] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const src = (large ? [icon.image, icon.thumb] : [icon.thumb, icon.image])[failed];
  if (!src) return <Typography textStyle="body-md-regular" color="secondary">Image didn’t load</Typography>;
  return (
    <img src={src} alt={large ? icon.name : ''} width={400} height={400} loading={eager || large ? 'eager' : 'lazy'} decoding="async"
      style={large && !loaded && !failed ? { background: `url("${icon.thumb}") center / contain no-repeat` } : undefined}
      onLoad={() => setLoaded(true)} onError={() => setFailed(failed + 1)} />
  );
}
