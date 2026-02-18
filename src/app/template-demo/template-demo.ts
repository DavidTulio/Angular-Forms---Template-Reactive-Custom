import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-template-demo',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './template-demo.html',
  styleUrl: './template-demo.css'
})
export class TemplateDemo {

  user = {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    eventType: '',
    attendance: '',
    agree: false
  };

  submit(form: any) {
    if (form.valid) {
      alert('Registration Successful!');
      form.reset();
    }
  }
}
