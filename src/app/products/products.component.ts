import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductsService } from './products.service'
import { Product } from '../product-detail/product';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
 allProduct: Product[]=[
    {
     // displaysearch: boolean = false;
      //searchedProduct: Product;
      //errorMessage: string;
      //showError: boolean = false;
      name: 'Tormove',
      image: 'assets/images/tablet1.jfif',
      use: "Pain relief",
      description: 'Used to relieve mild to moderate pain.',
      manufacturer: 'XYZPharma',
      price: 50,
      saltComposition: '',
      about: ''
    },
    {
      name: 'Citraxct',
      image: 'src/assets/images/tablet1.jfif',
      use: 'Digestive aid',
      description: 'Helps with digestion and acidity.',
      manufacturer: 'XYZPharma',
      price: 40,
      saltComposition: '',
      about: ''
    },
    {
      name: 'Diastag',
      image: 'src/assets/images/tablet1.jfif',
      use: 'Diarrhea',
      description: 'hepls to relief in diahrea',
      manufacturer: 'xyzpharma',
      price: 60,
      saltComposition: '',
      about: ''
    }
  ];
  searchedProduct: Product ;
  showError: boolean ;
  displaysearch: boolean ;
  errorMessage: string ;

  //Inject the Router and ProductsService object to the constructor
  constructor(private router: Router, private productsService: ProductsService) {}


  

  // implement getSpecificProducts() that will filter the details of the specific product registed for from the product list
  getSpecificProducts(val :string):void {    

    //implement call to getAllProducts() in productsService
  
    
   
  
 this.productsService.getProductByName(val).subscribe(
      (products: Product[]) => {
       if (products.length>0) {
          this.searchedProduct = products[0];
          this.displaysearch = true;
          this.showError = false;
        } else {
         this.displaysearch = false;
          this.showError = true;
          this.errorMessage = 'sorry this medicine is not manifactured by xyz pharma.';

    }
    },

      error => {
        this.displaysearch = false;
        this.showError = true;
        this.errorMessage = 'Error searching for product.';
     }
    );
  }


  ngOnInit() {
    //code to display all product on load of product page
    
    this.productsService.getAllProducts().subscribe(
      (products: Product[]) => {
        this.allProduct=products;
        this.showError = false;
     },
      error => {
        //this.showError = true;
        this.errorMessage = 'Failed to load products.';
      }
   );

  }

  viewDetails(product:Product) {
    // do programatically navigation to product-detail component, passing the product selected received as parameter of viewDetails()
      this.router.navigate(['/productdetail', product.name]);
  }
  //seeDetails(product:Product){
   // this.router.navigate(['/seedetails',])
 // }
  
}

  
