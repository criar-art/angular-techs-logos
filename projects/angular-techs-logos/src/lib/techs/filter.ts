import { techs, Tech } from './techs-data';
import type { TechCategory, TechName } from './meta';

/** Any string is accepted (names are case insensitive); known names are suggested. */
export type TechNameInput = TechName | (string & {});

export interface TechFilter {
  /** Show only these techs */
  list?: TechNameInput[];
  /** Show all techs except these */
  hiddenLogos?: TechNameInput[];
  /** Show only the techs of these categories */
  category?: TechCategory | TechCategory[];
  /** Show only the techs whose name contains this text */
  search?: string;
}

/** Old names of logos that were merged into another one. */
const aliases: Record<string, string> = { html5: 'html', turbo: 'turborepo', 'linux tux': 'linux' };
const canonical = (name: string) => aliases[name.toLowerCase()] ?? name.toLowerCase();

const lower = (items: string[]) => items.map(canonical);

/** Find a tech by name (case insensitive). */
export function getTech(name: string): Tech | undefined {
  const wanted = canonical(name);
  return techs.find((tech) => tech.name.toLowerCase() === wanted);
}

/** Apply list / hiddenLogos / category / search, keeping the default order. */
export function filterTechs(filter: TechFilter = {}, items: Tech[] = techs): Tech[] {
  let result = items;
  if (filter.list) {
    const list = lower(filter.list);
    result = result.filter((tech) => list.includes(tech.name.toLowerCase()));
  } else if (filter.hiddenLogos) {
    const hidden = lower(filter.hiddenLogos);
    result = result.filter((tech) => !hidden.includes(tech.name.toLowerCase()));
  }
  const categories = filter.category === undefined ? [] : ([] as string[]).concat(filter.category);
  if (categories.length) result = result.filter((tech) => categories.includes(tech.category));
  const search = filter.search?.trim().toLowerCase();
  if (search) result = result.filter((tech) => tech.name.toLowerCase().includes(search));
  return result;
}
