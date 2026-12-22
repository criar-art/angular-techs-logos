import { Type, signal } from '@angular/core';
import type { Tech } from './techs-data';

// Logos already downloaded, shared by every <angular-techs-logos> (module scope):
// after the first download a logo renders synchronously everywhere it is used.
const loaded = signal<ReadonlyMap<string, Type<unknown>>>(new Map());
const loading = new Map<string, Promise<void>>();

/** The logo component, once its file has been downloaded. */
export const loadedLogo = (tech: Tech): Type<unknown> | undefined => loaded().get(tech.name);

/** Downloads a logo once; later calls reuse the same request. */
export function loadLogo(tech: Tech): Promise<void> {
  let request = loading.get(tech.name);
  if (!request) {
    request = tech.load().then(
      (component) => loaded.update((map) => new Map(map).set(tech.name, component)),
      (error: unknown) => {
        loading.delete(tech.name); // allow a retry on the next render
        console.error(`angular-techs-logos: could not load the ${tech.name} logo`, error);
      },
    );
    loading.set(tech.name, request);
  }
  return request;
}
