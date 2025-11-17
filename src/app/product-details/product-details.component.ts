import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { cart, product } from '../data-type';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  productData: undefined | product
  productQuantity: number = 1
  removeCart = false
  cartData:product|undefined
  constructor(private activateRoute: ActivatedRoute, private productService: ProductService) { }
  ngOnInit(): void {
    let id = this.activateRoute.snapshot.paramMap.get('productId');
    // console.warn(id);
    id && this.productService.getProduct(id).subscribe((result) => {
      // console.warn(result);
      this.productData = result;
      let cartData = localStorage.getItem('localCart');
      if (id && cartData) {
        let items = JSON.parse(cartData);
        items = items.filter((item: product) => id == item.id.toString())
        if (items.length) {
          this.removeCart = true
        } else {
          this.removeCart = false
        }
      }
      let user = localStorage.getItem('user');
      if (user) {
        let userId = user && JSON.parse(user).id;
        this.productService.getCartList(userId)
        this.productService.cartData.subscribe((result) => {
          let item = result.filter((item: product) => id?.toString() === item.productId?.toString())
          if (item.length) {
            this.cartData = item[0];
            this.removeCart = true
          }
        })
      }

    });
  }
  handelQuantity(val: string) {
    if (this.productQuantity < 20 && val === 'plus') {
      this.productQuantity = this.productQuantity + 1;
    }
    else if (this.productQuantity > 1 && val === 'minus') {
      this.productQuantity = this.productQuantity - 1;
    }
  }
  AddToCart() {
    if (this.productData) {
      this.productData.quantity = this.productQuantity;
      if (!localStorage.getItem('user')) {
        this.productService.localAddToCart(this.productData);
        this.removeCart = true
      } else {
        let user = localStorage.getItem('user')
        let userId = user && JSON.parse(user).id;
        //console.warn(userId);
        let cartData: cart = {
          ...this.productData,
          userId,
          productId: this.productData.id
        }
        delete cartData.id;
        //console.warn(cartData);
        this.productService.addToCart(cartData).subscribe((result) => {
          if (result) {
            this.productService.getCartList(userId);
            this.removeCart = true
          }
        })

      }
      //console.warn(this.productData);

    }
  }
  removeToCart(productId: number) {
    if (!localStorage.getItem('user')) {
      this.productService.removeItemFromCart(productId);
    }else{
      let user = localStorage.getItem('user');
      let userId = user && JSON.parse(user).id;
      console.warn(this.cartData);
      this.cartData && this.productService.removeToCart(this.cartData?.id)
      .subscribe((result)=>{
        if(result){
          this.productService.getCartList(userId)
        }
      })
    }
    this.removeCart = false;
  }

}
