import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-custom-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './custom-form.html',
  styleUrl: './custom-form.css'
})
export class CustomForm {

  private fb = inject(FormBuilder);

  fitnessForm = this.fb.group({
    fullName: ['', Validators.required],
    age: ['', [Validators.required, Validators.min(18)]],
    email: ['', [Validators.required, Validators.email]],
    height: ['', Validators.required],
    weight: ['', Validators.required],
    plan: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]]
  });

  submit() {
    if (this.fitnessForm.valid) {
      alert('Membership Created!');
      this.fitnessForm.reset();
    } else {
      this.fitnessForm.markAllAsTouched();
    }
  }
}
