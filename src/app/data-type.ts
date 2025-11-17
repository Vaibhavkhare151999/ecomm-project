export interface Signup{
    name:string,
    password:string,
    email:string
}
export interface Login{
    email:String;
    password:String;
}
export interface product{
    quantity: undefined|number;
    name:string;
    price:number,
    category:string;
    color:string;
    description:string;
    image:string;
    id:number;
    productId:number|undefined
}
export interface cart{
    quantity: undefined|number;
    name:string;
    price:number,
    category:string;
    color:string;
    description:string;
    image:string;
    id:number |undefined;
    userId:number;
    productId:number
}
export interface priceSummary{
    price:number,
    discount:number,
    tax:number,
    delivery:number,
    total:number
}
export interface order{
    email:string,
    address:string,
    contact:string,
    totalPrice:number,
    userId:string,
    id:number|undefined 
}