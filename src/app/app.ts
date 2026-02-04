import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CustomerList } from "./components/customer-list/customer-list";
import { CustomerForm } from './components/customer-form/customer-form';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CustomerList,CustomerForm],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('customer-crud-ui');
}
