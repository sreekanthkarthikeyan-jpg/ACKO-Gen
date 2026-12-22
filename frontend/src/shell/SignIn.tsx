import { useEffect, useRef, useState, type FormEvent } from 'react';
import { askForAccess, signIn, type Session } from '../api/client';
import { Alert, Button, TextInput, Typography } from '../umbrella';

const clean = (email: string) => email.trim().toLowerCase();

/** One field: the work email. Somebody without permission stays here and can ask for it.
    `known` is a person who is signed in but may not use Icon Gen. */
export function SignIn({ known, onDone }: { known: Session | null; onDone: (session: Session) => void }) {
  const [email, setEmail] = useState(known?.email ?? '');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [checked, setChecked] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => { document.title = 'Log in, Icon Gen'; }, []);

  // Another address is another person, so the message goes away while they type.
  const refused = known && clean(email) === known.email ? known : null;
  const asking = Boolean(refused && !refused.requested);
  const fail = (message: string) => { setError(message); field.current?.focus(); };

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    const address = clean(email);
    if (!/^[^@\s]{2,}@acko\.tech$/.test(address)) return fail('Enter your work email, such as name@acko.tech.');
    setBusy(true);
    setError('');
    try {
      if (refused && asking) {
        setChecked(false);
        onDone({ ...refused, ...await askForAccess() });
      } else {
        const session = await signIn(address);
        if (!session) fail('We couldn’t log you in. Try again.');
        else { setChecked(Boolean(refused)); onDone(session); }
      }
    } catch (e) { fail((e as Error).message); }
    setBusy(false);
  }

  return (
    <main className="ig-signin">
      <form onSubmit={submit} noValidate>
        <img src="/icongen/brand/logo-512.png" alt="" width={72} height={72} />
        <Typography textStyle="heading-xl" as="h1">Log in to Icon Gen</Typography>
        <TextInput inputRef={field} size="lg" inputType="email" name="email" autoComplete="email" label="Work email" placeholder="name@acko.tech"
          value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }} error={!!error} errorText={error} />
        {refused && (refused.requested ? (
          <Alert key={`${checked}`} variant="info" title={checked ? 'Not approved yet' : 'Request sent'}>An admin has to approve it. Check again later.</Alert>
        ) : (
          <Alert variant="error" title="You don’t have access to Icon Gen">Send a request and an admin will review it.</Alert>
        ))}
        <Button type="submit" size="lg" fullWidth aria-busy={busy}>
          {asking ? (busy ? 'Sending' : 'Send a request') : busy ? 'Checking' : refused ? 'Check again' : 'Continue'}
        </Button>
      </form>
    </main>
  );
}
