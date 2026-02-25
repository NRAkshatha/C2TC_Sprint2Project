import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { ShopComponent } from './app/shop.component';

bootstrapApplication(ShopComponent, {
  providers: [provideHttpClient()]
}).catch(err => console.error(err));
