import { Injectable } from '@angular/core';
import { Customer } from '../models/customer';

import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { environment } from '../../environments/environments';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private baseUrl = `${environment.apiBaseUrl}/api/customers`;
  private editCustomerSubject = new BehaviorSubject<Customer | null>(null);
  editCustomer$ = this.editCustomerSubject.asObservable();
  private refreshSubject = new Subject<void>();
  refresh$ = this.refreshSubject.asObservable();

 
  constructor(private http: HttpClient) {
  }
 triggerRefresh() {
    this.refreshSubject.next();
  }

  selectCustomer(customer: Customer) {
    this.editCustomerSubject.next(customer);
  }
  createCustomer(payload: Customer): Observable<Customer> {
    return this.http.post<Customer>(this.baseUrl, payload);
  }
  getAll(): Observable<Customer[]> {
    return this.http.get<Customer[]>(this.baseUrl);

  }
  updateCustomer(payload: Customer): Observable<Customer> {
    return this.http.put<Customer>(`${this.baseUrl}/${payload.id}`, payload);
  }
  deleteCustomer(id: number): Observable<void> {
  return this.http.delete<void>(`${this.baseUrl}/${id}`);
}
}
