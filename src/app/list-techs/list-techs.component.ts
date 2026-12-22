import { Component, computed, signal, effect, inject, ChangeDetectionStrategy } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { NucleusBox } from 'nucleus-angular';
import {
  AngularTechsLogosComponent,
  TechCategory,
  filterTechs,
  techCategories,
  techs,
} from '../../../projects/angular-techs-logos/src/public-api';

type Option = 'raw' | 'hiddenLabel' | 'mono' | 'link';

// Static icon paths (no user input), trusted to keep the SVG markup.
const ICONS = {
  "search": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/>",
  "raw": "<path d=\"m8 8-5 4 5 4M16 8l5 4-5 4M13.5 5l-3 14\"/>",
  "hiddenLabel": "<path d=\"M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A9.8 9.8 0 0 1 12 5c5 0 9 4.5 10 7-.4 1-1.2 2.3-2.4 3.5M6.6 6.6C4.4 8 2.8 10.1 2 12c1 2.5 5 7 10 7 1.8 0 3.4-.5 4.8-1.3\"/>",
  "mono": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3a9 9 0 0 1 0 18z\" fill=\"currentColor\"/>",
  "link": "<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>"
};

const stored = (key: Option) => JSON.parse(localStorage.getItem(key) || 'false') as boolean;

@Component({
  selector: 'list-techs',
  imports: [AngularTechsLogosComponent, NucleusBox],
  templateUrl: './list-techs.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './list-techs.component.scss',
})
export class ListTechsComponent {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly svg = (paths: string): SafeHtml => this.sanitizer.bypassSecurityTrustHtml(paths);

  readonly total = techs.length;
  readonly searchIcon = this.svg(ICONS.search);
  readonly categories = techCategories.map((item) => ({
    ...item,
    count: techs.filter((tech) => tech.category === item.id).length,
  }));
  readonly options: { id: Option; label: string; icon: SafeHtml }[] = [
    { id: 'raw', label: 'Raw', icon: this.svg(ICONS.raw) },
    { id: 'hiddenLabel', label: 'Hidden label', icon: this.svg(ICONS.hiddenLabel) },
    { id: 'mono', label: 'Mono', icon: this.svg(ICONS.mono) },
    { id: 'link', label: 'Link', icon: this.svg(ICONS.link) },
  ];

  readonly search = signal('');
  readonly category = signal<TechCategory | undefined>(undefined);
  readonly state = signal<Record<Option, boolean>>({
    raw: stored('raw'),
    hiddenLabel: stored('hiddenLabel'),
    mono: stored('mono'),
    link: stored('link'),
  });

  readonly results = computed(() =>
    filterTechs({ search: this.search(), category: this.category() }).length
  );

  private readonly persist = effect(() => {
    for (const [key, value] of Object.entries(this.state())) {
      localStorage.setItem(key, JSON.stringify(value));
    }
  });

  toggle(id: Option): void {
    this.state.update((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }
}
