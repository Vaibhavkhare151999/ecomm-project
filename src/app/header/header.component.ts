import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'
import { ProductService } from '../services/product.service';
import { product } from '../data-type';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  menuType: string = 'default';
  sellerName: string = '';
  userName: string = '';
  searchResult:undefined|product[];
  cartItems=0;
  constructor(private route: Router,private productService:ProductService) { }
  ngOnInit(): void {
    this.route.events.subscribe((val: any) => {
      if (val.url) {
        if (localStorage.getItem('seller') && val.url.includes('seller')) {
          this.menuType = 'seller';
          //This code is for fetching name from localStorage
            let sellerStore = localStorage.getItem('seller');
            let sellerData = sellerStore && JSON.parse(sellerStore)[0];
            //console.warn(sellerData);
            this.sellerName = sellerData.name;
        }else if(localStorage.getItem('user')){
          this.menuType='user';
          let userStore = localStorage.getItem('user');
          let userData = userStore && JSON.parse(userStore);
          //console.warn(userData);
          
          this.userName = userData.username;
          this.productService.getCartList(userData.id)
        }
         else {
          this.menuType = 'default';
        }
      }
    })
    let cartData = localStorage.getItem('localCart');
    if(cartData){
      this.cartItems=JSON.parse(cartData).length
    }
    this.productService.cartData.subscribe((items)=>{
      this.cartItems=items.length;
    })
  }

  logout() {
    localStorage.removeItem('seller');
    this.route.navigate(['/'])
  }
  userLogout(){
    localStorage.removeItem('user');
    this.route.navigate(['/user-auth'])
    this.productService.cartData.emit([])
  }
  searchProducts(query:KeyboardEvent){
    if(query){
      const element = query.target as HTMLInputElement;
      // console.warn(element.value);
      this.productService.searchProducts(element.value).subscribe((result)=>{
        console.log(result);
        if(result.length>5){
          result.length=5;
        }
        this.searchResult=result;
      });
    }
  }

  hideSearch(){
    this.searchResult=undefined;
  }
  submitSearch(val:string){
    // console.warn(val);
    this.route.navigate([`search/${val}`])
  }
  redirectToDetails(itemId:number){
    this.route.navigate([`/details/${itemId}`])
  }

}
