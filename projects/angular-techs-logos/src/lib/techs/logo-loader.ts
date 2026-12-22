import { Type, WritableSignal, signal, untracked } from '@angular/core';
import type { Tech } from './techs-data';

// Logos already downloaded, shared by every <angular-techs-logos> (module scope):
// after the first download a logo renders synchronously everywhere it is used.
const loaded = new Map<string, WritableSignal<Type<unknown> | undefined>>();
const loading = new Map<string, Promise<void>>();

function logoState(name: string): WritableSignal<Type<unknown> | undefined> {
  let state = loaded.get(name);
  if (!state) {
    state = signal<Type<unknown> | undefined>(undefined);
    loaded.set(name, state);
  }
  return state;
}

/** The logo component, once its file has been downloaded. */
export const loadedLogo = (tech: Tech): Type<unknown> | undefined => logoState(tech.name)();

/** Downloads a logo once; later calls reuse the same request. */
export function loadLogo(tech: Tech): Promise<void> {
  const state = logoState(tech.name);
  if (untracked(state)) return Promise.resolve();

  let request = loading.get(tech.name);
  if (!request) {
    request = tech.load().then(
      (component) => state.set(component),
      (error: unknown) => {
        console.error(`angular-techs-logos: could not load the ${tech.name} logo`, error);
      },
    ).finally(() => loading.delete(tech.name));
    loading.set(tech.name, request);
  }
  return request;
}
