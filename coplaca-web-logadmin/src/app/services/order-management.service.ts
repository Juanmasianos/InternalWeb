import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OrderManagementService {
  private readonly apiUrl = `${environment.apiUrl}/orders`;

  constructor(private readonly http: HttpClient) {}

  getAllOrders(status?: string, page = 0, size = 20): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    if (status) {
      params = params.set('status', status);
    }
    return this.http.get<any>(this.apiUrl, { params });
  }

  getOrderDetails(orderId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${orderId}`);
  }

  getConfirmedOrders(warehouseId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/warehouse/${warehouseId}/confirmed`);
  }

  getInTransitOrders(warehouseId: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/warehouse/${warehouseId}/in-transit`);
  }

  assignOrder(orderId: number, deliveryAgentId: number): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${orderId}/assign`, { deliveryAgentId });
  }

  cancelOrder(orderId: number, reason?: string): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${orderId}/cancel`, { reason });
  }
}
