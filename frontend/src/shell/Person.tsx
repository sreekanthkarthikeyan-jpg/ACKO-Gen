import { Avatar } from '../umbrella';

/** Initials from a work email, so anna.rao@ becomes AR. */
export const Person = ({ email }: { email: string }) => (
  <Avatar size={32} initials={email.split('@')[0].split(/[._-]/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('')} />
);
