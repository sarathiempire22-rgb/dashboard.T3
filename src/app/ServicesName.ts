
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';   

@Injectable({
  providedIn: 'root',
})
export class Users {

  private baseUUrl = 'https://jsonplaceholder.typicode.com';

  constructor(private http: HttpClient) {}

  getUser(): Observable<any[]> {
    return this.http
      .get<any[]>(`${this.baseUUrl}/users`)
      .pipe(
        map(users => {
          const expandedUsers: any[] = [];

          for (let i = 0; i < 10; i++) {   // 10 × 10 = 100 users
            users.forEach(user => {
             expandedUsers.push({
  ...user,
  id: user.id + i * 10,
  name: user.name + ' ' + (i + 1),
  email: `user${user.id + i * 10}@mail.com`,
  phone: '90000000' + (user.id + i)
});
            });
          }

          return expandedUsers;
        })
      );
  }

  signleUser(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUUrl}/users/${id}`);
  }
}