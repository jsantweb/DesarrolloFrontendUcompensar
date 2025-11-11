import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  private readonly fb = inject(FormBuilder);
  protected contactForm: FormGroup;

  constructor() {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  protected get name() { return this.contactForm.get('name'); }
  protected get email() { return this.contactForm.get('email'); }
  protected get message() { return this.contactForm.get('message'); }

  protected onSubmit(): void {
    if (this.contactForm.valid) {
      console.log('Formulario enviado:', this.contactForm.value);
      // Aquí se podría enviar el formulario a un backend
      this.contactForm.reset();
    } else {
      console.log('Formulario inválido');
      this.contactForm.markAllAsTouched();
    }
  }
}