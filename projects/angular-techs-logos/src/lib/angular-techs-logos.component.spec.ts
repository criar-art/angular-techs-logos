import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AngularTechsLogosComponent } from './angular-techs-logos.component';
import { AngularTechsLogosModule } from './angular-techs-logos.module';
import { techs } from './techs/techs-data';
import { techCategories } from './techs/meta';
import { filterTechs } from './techs/filter';
import { ClaudeLogo, HBOMaxLogo } from './techs/icons';

@Component({
  imports: [ClaudeLogo, HBOMaxLogo],
  template: `<logo-claude style="font-size: 48px" /><logo-hbomax />`,
})
class StandaloneLogosHost {}

describe('AngularTechsLogosComponent', () => {
  let fixture: ComponentFixture<AngularTechsLogosComponent>;
  let el: HTMLElement;

  const set = (inputs: Record<string, unknown>) => {
    for (const [key, value] of Object.entries(inputs)) {
      fixture.componentRef.setInput(key, value);
    }
    fixture.detectChanges();
  };
  const captions = () =>
    Array.from(el.querySelectorAll('figcaption')).map((c) => c.textContent?.trim());

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AngularTechsLogosComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AngularTechsLogosComponent);
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('renders every logo by default', () => {
    expect(el.querySelectorAll('figure').length).toBe(techs.length);
  });

  it('still works through the NgModule', async () => {
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({ imports: [AngularTechsLogosModule] }).compileComponents();
    const moduleFixture = TestBed.createComponent(AngularTechsLogosComponent);
    moduleFixture.componentRef.setInput('name', 'vue');
    moduleFixture.detectChanges();
    expect(moduleFixture.nativeElement.querySelector('figcaption').textContent.trim()).toBe('Vue');
  });

  it('renders a single logo with a custom label and class', () => {
    set({ name: 'angular', label: 'Angular 22', class: 'custom' });
    const figure = el.querySelector('figure')!;
    expect(el.querySelectorAll('figure').length).toBe(1);
    expect(figure.classList).toContain('tech-container');
    expect(figure.classList).toContain('angular');
    expect(figure.classList).toContain('custom');
    expect(captions()).toEqual(['Angular 22']);
  });

  it('renders only the techs of list, in the default order, ignoring name', () => {
    set({ name: 'vue', list: ['vue', 'Angular', 'react'] });
    expect(captions()).toEqual(['Vue', 'React', 'Angular']);
  });

  it('hides the techs of hiddenLogos (case insensitive)', () => {
    set({ hiddenLogos: ['Vue', 'REACT'] });
    expect(el.querySelectorAll('figure').length).toBe(techs.length - 2);
  });

  it('filters by category and search', () => {
    set({ category: 'brazil', search: 'pay' });
    expect(captions()).toEqual(['PicPay']);
  });

  it('accepts several categories', () => {
    const ai = filterTechs({ category: 'ai' }).length;
    const os = filterTechs({ category: 'os' }).length;
    expect(filterTechs({ category: ['ai', 'os'] }).length).toBe(ai + os);
  });

  it('gives every tech a known category', () => {
    const ids: string[] = techCategories.map((c) => c.id);
    expect(techs.every((t) => ids.includes(t.category))).toBeTrue();
  });

  it('applies size through --vtl-size', () => {
    set({ name: 'vue', size: '80px' });
    const figure = el.querySelector('figure') as HTMLElement;
    expect(figure.style.getPropertyValue('--vtl-size')).toBe('80px');
  });

  it('shows the label as a tooltip with hiddenLabel', () => {
    set({ name: 'vue', hiddenLabel: true });
    expect(el.querySelector('figcaption')!.classList).toContain('tooltip');
  });

  it('links to the website', () => {
    set({ name: 'claude', link: true });
    const a = el.querySelector('a')!;
    expect(a.getAttribute('href')).toBe('https://claude.ai');
    expect(a.getAttribute('target')).toBe('_blank');
    expect(a.getAttribute('rel')).toBe('noopener noreferrer');
    expect(a.querySelector('figure')).toBeTruthy();
  });

  it('renders raw icons, with links', () => {
    set({ list: ['vue', 'react'], raw: true, link: true });
    expect(el.querySelector('figure')).toBeNull();
    expect(el.querySelectorAll('a .tech-icon svg').length).toBe(2);
  });

  it('labels every logo for screen readers', () => {
    set({ list: ['claude', 'vue'] });
    const svgs = Array.from(el.querySelectorAll('svg'));
    expect(svgs.map((s) => s.getAttribute('aria-label'))).toEqual(['Vue logo', 'Claude logo']);
    expect(svgs.every((s) => s.getAttribute('role') === 'img')).toBeTrue();
  });

  it('adds the mono class to the host', () => {
    set({ mono: true });
    expect(el.classList).toContain('vtl-mono');
  });

  it('renders individual logos by their own tag', () => {
    const host = TestBed.createComponent(StandaloneLogosHost);
    host.detectChanges();
    const claude = host.nativeElement.querySelector('logo-claude svg') as SVGElement;
    expect(claude.getAttribute('aria-label')).toBe('Claude logo');
    expect(claude.getBoundingClientRect().height).toBeCloseTo(48, 0);
    expect(host.nativeElement.querySelector('logo-hbomax svg')).toBeTruthy();
  });
});
