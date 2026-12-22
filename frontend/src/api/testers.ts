/** Two addresses for trying Icon Gen as two people at once. Each one keeps its own sign-in. They work only on this
    computer's dev server: a published build leaves this list out. Roles are still decided by the server. */
const TESTERS: Record<string, string> = {
  'designer.localhost': 'test.designer@acko.tech',
  'admin.localhost': 'local.admin@acko.tech',
};
export const tester = import.meta.env.DEV ? TESTERS[window.location.hostname] : undefined;
