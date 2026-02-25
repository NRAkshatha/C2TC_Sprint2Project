import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ShopService } from './shopservice';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.css']
})
export class ShopComponent implements OnInit {

  shops: any[] = [];      
  shop: any = {};         

  isEditMode: boolean = false;
  editId: number | null = null;

  constructor(private shopService: ShopService) {}
  ngOnInit(): void {
    this.loadShops();
  }

  loadShops() {
    this.shopService.getAllShops().subscribe(data => {
      this.shops = data;
    });
  }

  
  saveShop(form: NgForm) {

    if (this.isEditMode && this.editId !== null) {

    this.shopService.updateShop(this.editId, this.shop)
        .subscribe(updatedShop => {

        const index = this.shops.findIndex(s => s.id === this.editId);
          if (index !== -1) {
            this.shops[index] = updatedShop;
          }

          this.resetForm(form);
        });

    } else {

     this.shopService.addShop(this.shop)
        .subscribe(newShop => {
          this.shops.push(newShop);
          this.resetForm(form);
        });
    }
  }

 editShop(shop: any, form: NgForm) {
  this.isEditMode = true;
  this.editId = shop.id;

this.shop = { ...shop };
}

  deleteShop(id: number) {
    if (confirm('Are you sure?')) {
      this.shopService.deleteShop(id).subscribe(() => {
        this.loadShops();
      });
    }
  }

  resetForm(form: NgForm) {
    form.resetForm();     
    this.shop = {};
    this.isEditMode = false;
    this.editId = null;
  }
}
