import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ShopService {

  private api = 'http://localhost:8080/shopmaster/api/shops';

  constructor(private http: HttpClient) {}

  getAllShops() {
    return this.http.get<any[]>(this.api);
  }

  addShop(shop: any) {
    return this.http.post(this.api, shop);
  }

  updateShop(id: number, shop: any) {
    return this.http.put(`${this.api}/${id}`, shop);
  }

  deleteShop(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
