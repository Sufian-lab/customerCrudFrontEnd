import { ChangeDetectorRef, Component } from '@angular/core';
import { Customer } from '../../models/customer';
import { CustomerService } from '../../services/customer';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule, MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule],
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.scss',
})
export class CustomerList {
  customers: Customer[] = [];
  displayedColumns: string[] = ['sn', 'name', 'email', 'phone', 'actions'];
  constructor(private customerService: CustomerService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.loadCustomers();
    this.customerService.refresh$.subscribe(() => {
      this.loadCustomers();
      this.cdr.detectChanges();
    });
   
  }
  
  loadCustomers(): void {
    this.customerService.getAll().subscribe({
      next: (data) => (this.customers = data,
        this.cdr.detectChanges()
      ),
      error: () => (this.customers = []),
    });
  }

  editCustomer(customer: Customer) {

    this.customerService.selectCustomer(customer);
  }

  deleteCustomer(id: number) {
    if (!confirm('Are you sure you want to delete?')) return;
    this.customerService.deleteCustomer(id).subscribe(() => {
      this.loadCustomers()
    });
  }
}
