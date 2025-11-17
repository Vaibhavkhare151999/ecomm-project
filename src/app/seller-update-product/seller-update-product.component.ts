import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/product.service';
import { product } from '../data-type';

@Component({
  selector: 'app-seller-update-product',
  templateUrl: './seller-update-product.component.html',
  styleUrls: ['./seller-update-product.component.css']
})
export class SellerUpdateProductComponent implements OnInit{
  productData:undefined|product;
  productUpdateMessage:undefined|string;
  constructor(private route:ActivatedRoute, private product:ProductService){}
  ngOnInit(): void {
    let productId = this.route.snapshot.paramMap.get('id');
    // console.warn(productId);
    productId && this.product.getProduct(productId).subscribe((data)=>{
      // console.warn(data);
      this.productData = data;
    });
  }
  update(product:product){
    // console.warn(product);
    if(this.productData){
      product.id = this.productData?.id;
    }
    this.product.updateProduct(product).subscribe((result:any)=>{
      // console.warn("data",result);
      if(result){
        this.productUpdateMessage="Product has updated ";
      }
    });
    setTimeout(()=>{
      this.productUpdateMessage=undefined;
    },1000)
  }
}

