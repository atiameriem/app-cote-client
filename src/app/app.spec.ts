import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
<<<<<<< HEAD
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, AngularProject4dasi13');
=======
<<<<<<< HEAD
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, AngularProject4dasi13');
=======
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, projet');
>>>>>>> 5140373d66edc0bd46fae721b34e621f2cd96a8b
>>>>>>> 094a7c1efe3537cd8c4bdfb2dd8e2110cedf17e1
  });
});
