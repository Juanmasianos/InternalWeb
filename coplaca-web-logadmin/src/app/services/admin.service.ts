import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = `${environment.apiUrl}/admin`;

  constructor(private http: HttpClient) {}

  // Statistics endpoints
  getProductStats(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/stats/products-detailed`);
  }

  getOrderStats(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/stats/orders`);
  }

  getUserStats(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/stats/users`);
  }

  getTodayOrders(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/orders/today`);
  }

  // User management endpoints
  getActiveUsers(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/users/active`);
  }

  getDisabledUsers(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/users/disabled`);
  }

  reactivateUser(userId: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/users/${userId}/reactivate`, {});
  }

  disableUser(userId: number): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/users/${userId}/disable`, {});
  }
}
