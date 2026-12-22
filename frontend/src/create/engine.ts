/* The prompt engine that today's page uses, loaded as it is from web/icongen/engine.js.
   Its prompts and style rules must not change here: this file only calls them. */
export interface EngineRef { url: string; label: string; group: string }
export interface AutoPick { url: string; group: string; hit: string[] }
export interface Engine {
  load(): Promise<{ settings: unknown; manifest: unknown }>;
  setApproved(items: { src: string; title: string }[]): void;
  setRefs(refs: EngineRef[]): void;
  setOutside(present: boolean, recreate: boolean): void;
  setOptions(options: Record<string, string>): void;
  defaults(): Record<string, string>;
  autoPicks(scene: string): AutoPick[];
  buildPrompt(scene: string): string;
  buildIterationPrompt(item: { prompt: string }, change: string): string;
  refNote(group: string, label: string): string;
  outsideNote(): string;
  libLabel(key: string): string;
}

let loading: Promise<Engine> | null = null;

export function loadEngine(): Promise<Engine> {
  loading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = '/icongen/engine.js';
    script.onload = () => resolve();
    script.onerror = () => { script.remove(); reject(new Error()); };
    document.head.append(script);
  }).then(async () => {
    const engine = (window as unknown as { IcongenEngine: Engine }).IcongenEngine;
    // It answers with nothing, not an error, when its rules didn't arrive. Never build a prompt without them.
    const { settings, manifest } = await engine.load();
    if (!settings || !manifest) throw new Error();
    return engine;
  }).catch(() => {
    loading = null;
    throw new Error('The ACKO style rules didn’t load. Check your connection and try again.');
  });
  return loading;
}
