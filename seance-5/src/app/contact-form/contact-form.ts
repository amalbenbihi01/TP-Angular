import { ChangeDetectionStrategy, Component, model, signal } from '@angular/core';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.css',
})
export class ContactForm {
  protected readonly email = signal('');
  protected readonly nom = model('');
  protected readonly soumis = signal(false);

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.soumis.set(true);
  }
}
