import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { CustomerService } from '../../services/customer';
import { Customer } from '../../models/customer';
@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule],
  templateUrl: './customer-form.html',
  styleUrl: './customer-form.scss',
})
export class CustomerForm {
  customerForm;
  ButtonName: string = "Save"

  constructor(private fb: FormBuilder, private customerService: CustomerService) {

    this.customerForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.maxLength(100)]],
      lastName: ['', [Validators.required, Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      id: []
    });
  }
  ngOnInit() {

    this.customerService.editCustomer$.subscribe(customer => {
      if (customer) {
        this.customerForm.patchValue(customer);
        this.ButtonName = "Update"
      } else {
        this.customerForm.reset();
        this.ButtonName = "Save"
      }
    });
  }

  submit(type: any): void {
    debugger
    let payload: any = {
      firstName: this.customerForm.value.firstName,
      lastName: this.customerForm.value.lastName,
      email: this.customerForm.value.email,
      phone: this.customerForm.value.phone
    };

    if (type === 'update') {
      payload.id = this.customerForm.value.id; // send id only when updating
    }

    if (type === 'save') {
      this.customerService.createCustomer(payload).subscribe({
        next: () => {
          this.customerService.triggerRefresh();
          alert('Customer created');
          this.customerForm.reset();

        },
        error: err => console.error(err)
      });

    } else {
      this.customerService.updateCustomer(payload).subscribe({
        next: () => {
          alert('Customer updated!');
          this.customerForm.reset();
          this.customerService.triggerRefresh();
          this.ButtonName="Save"
        },
        error: err => console.error(err)
      });
    }
    
  }
  clearALL() {
    this.customerForm.reset()
    this.ButtonName = 'Save'
  }

}
