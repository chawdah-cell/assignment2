import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Customer } from '../../models/customer';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-customer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.css']
})
export class CustomerComponent implements OnInit {
  @Input() customerId: string = '';
  customer: Customer | undefined;

  constructor(private customerService: CustomerService) {}

  ngOnInit(): void {
    if (this.customerId) {
      this.customer = this.customerService.getCustomerById(this.customerId);
    }
  }
}