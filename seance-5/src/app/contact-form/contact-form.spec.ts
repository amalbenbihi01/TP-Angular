import { TestBed } from '@angular/core/testing';
import { ContactForm } from './contact-form';

describe('ContactForm', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactForm],
    }).compileComponents();
  });

  it('should create the ContactForm component', () => {
    const fixture = TestBed.createComponent(ContactForm);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should update email signal and nom model on input and submit the form', () => {
    const fixture = TestBed.createComponent(ContactForm);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const emailInput = compiled.querySelector('#email') as HTMLInputElement;
    const nomInput = compiled.querySelector('#nom') as HTMLInputElement;
    const form = compiled.querySelector('form') as HTMLFormElement;

    emailInput.value = 'amal@exemple.com';
    emailInput.dispatchEvent(new Event('input'));

    nomInput.value = 'Amal';
    nomInput.dispatchEvent(new Event('input'));

    fixture.detectChanges();
    expect(emailInput.value).toBe('amal@exemple.com');
    expect(nomInput.value).toBe('Amal');

    form.dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    const confirmation = compiled.querySelector('.confirmation')?.textContent;
    expect(confirmation).toContain('Amal');
    expect(confirmation).toContain('amal@exemple.com');
  });
});
