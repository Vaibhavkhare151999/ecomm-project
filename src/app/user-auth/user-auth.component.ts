import { Component, OnInit } from '@angular/core';
import { Login, Signup, cart, product } from '../data-type';
import { UserService } from '../services/user.service';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-user-auth',
  templateUrl: './user-auth.component.html',
  styleUrls: ['./user-auth.component.css']
})
export class UserAuthComponent implements OnInit {
  showLogin: boolean = true;
  authError: string = ""
  constructor(private userService: UserService, private productService: ProductService) { }
  ngOnInit(): void {
    this.userService.userAuthReload();
  }
  signUp(data: Signup) {
    //console.warn(data);
    this.userService.userSignUp(data);
  }
  logIn(data: Login) {
    //console.warn(data);
    this.userService.userLogIn(data);
    this.userService.inValidUserAuth.subscribe((result) => {
      //console.warn(result);
      if (result) {
        this.authError = "Please enter valid user details";
      }
      else {
        this.localCartToRemoteCart();
      }
    })
  }
  openLogin() {
    this.showLogin = true;
  }
  openSignUp() {
    this.showLogin = false;
  }
  localCartToRemoteCart() {
    let data = localStorage.getItem('localCart');
    console.warn("Data is "+data);
    
    let user = localStorage.getItem('user');
    console.warn("USer is "+user);
    let userId = user && JSON.parse(user).id;
    console.warn("USer Id is "+userId);
    if (data) {
      let cartDataList: product[] = data && JSON.parse(data)
      cartDataList.forEach((product: product, index) => {
        let cartData: cart = {
          ...product,
          userId: userId,
          productId: product.id
        }
        delete cartData.id;
        setTimeout(() => {
          this.productService.addToCart(cartData).subscribe((result) => {
            if (result) {
              console.warn("Cart Items Shifted from loacal Storage to JSON Server");
            }
          });
          if (cartDataList.length === index + 1) {
            localStorage.removeItem('localCart');
          }
        }, 500);
      });
    }
    setTimeout(() => {
      this.productService.getCartList(userId)
    }, 2000);
  }
}
