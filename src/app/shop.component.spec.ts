import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { ShopComponent } from './shop.component';
import { ShopService } from './shopservice';

describe('ShopComponent', () => {
  let component: ShopComponent;
  let fixture: ComponentFixture<ShopComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
  declarations: [ShopComponent],
  imports: [
    FormsModule,
    HttpClientTestingModule
  ],
  providers: [ShopService]
}).compileComponents();


    fixture = TestBed.createComponent(ShopComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the shop component', () => {
    expect(component).toBeTruthy();
  });
});
