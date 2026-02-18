import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reactive-demo',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './reactive-demo.html',
  styleUrl: './reactive-demo.css'
})
export class ReactiveDemo {

  private fb = inject(FormBuilder);

  jobForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    position: ['', Validators.required],
    experience: ['', [Validators.required, Validators.min(1)]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    portfolio: ['', Validators.required],
    coverLetter: ['', Validators.required]
  });

  submit() {
    if (this.jobForm.valid) {
      alert('Application Submitted!');
      this.jobForm.reset();
    } else {
      this.jobForm.markAllAsTouched();
    }
  }
}
