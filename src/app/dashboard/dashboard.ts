
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';  
import { Users } from '../ServicesName';
import { AppStatCardComponent } from "../app-stat-card/app-stat-card";
import { AppRecentListComponent } from '../app-recent-list/app-recent-list';
import { AppChartCardComponent } from '../app-chart-card/app-chart-card';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,   
    AppStatCardComponent,
    AppRecentListComponent,
    AppChartCardComponent
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class DashboardComponent implements OnInit {

  selectedUser: any = null;
  loading = true;
  error = false;

  data: any[] = [];
  filteredData: any[] = [];
  paginatedData: any[] = [];

  companies: string[] = [];
  websites: string[] = [];
  phones: string[] = [];

  selectedCompany: string = 'All';
  selectedWebsite: string = 'All';
  selectedPhone: string = 'All';

  currentPage: number = 1;
  itemsPerPage: number = 5;
  totalPages: number = 0;

  constructor(private usersService: Users) {}

  ngOnInit(): void {
    this.getUseList();
  }

  getUseList(): void {
    this.usersService.getUser().subscribe({
      next: (res) => {
        this.data = res;

        this.companies = [...new Set(this.data.map(user => user.company?.name))];
        this.websites = [...new Set(this.data.map(user => user.website))];
        this.phones = [...new Set(this.data.map(user => user.phone))];

        this.applyFilters();

        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }

  applyFilters() {
    this.filteredData = this.data.filter(user => {

    const companyMatch =
      this.selectedCompany === 'All' ||
       user.company?.name === this.selectedCompany;

    const websiteMatch =
      this.selectedWebsite === 'All' ||
       user.website === this.selectedWebsite;

    const phoneMatch =
      this.selectedPhone === 'All' ||
       user.phone === this.selectedPhone;

       return companyMatch && websiteMatch && phoneMatch;
  }); 

    this.currentPage = 1;
    this.totalPages = Math.ceil(this.filteredData.length / this.itemsPerPage);
    this.updatePagination();
  }

  updatePagination() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.paginatedData = this.filteredData.slice(start, end);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagination();
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
    }
  }

 
  selectUser(user: any) {
    this.selectedUser = JSON.parse(JSON.stringify(user));
  }

 
  saveUser() {

    if (!this.selectedUser) return;

    const index = this.data.findIndex(
      user => user.id === this.selectedUser.id
    );

    if (index !== -1) {
      this.data[index] = { ...this.selectedUser };
    }

    this.applyFilters();

    // Close modal
    this.selectedUser = null;
  }

}