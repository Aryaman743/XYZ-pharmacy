import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Quarterinfo } from './Quarterinfo';
import { InvestorsService } from './investors.service';
import {CheckcasingPipe} from './checkcasing.pipe';
@Component({
  selector: 'app-investors',
  templateUrl: './investors.component.html',
  styleUrls: ['./investors.component.css']
})
export class InvestorsComponent implements OnInit {
  quaterForm: FormGroup | undefined;
  //quaterDetails;
   quaterDetails: Quarterinfo[] = [];
  showTable: boolean = false;
  selectedQDetails: any;
  errorMessage: string='';
  showError: boolean = false;
  //selectedQDetails:Quaterinfo;

 
     

  


 //Inject the FormBuilder and investorsService, InvestorsService and CheckcasingPipe objects to the constructor
 constructor( private fb: FormBuilder,private investorsService: InvestorsService,private casingPipe: CheckcasingPipe) { }

 ngOnInit() {
   //Initialize the variable quaterForm with a FormBuilder group method containing the below mentioned form control.
   //quater: required validation
   //fyear: required validation
   
  // this.quaterForm = this.fb.group({
    //  quater: ['', Validators.required],
      //fyear: ['', Validators.required]
    //});

 }
       
 //ngOninit


 //Implement getQDetails method that takes in value from input field and display the details of the quater asked for
 getQDetails() {
 
 

 }
 // selectedQDetailskey(selectedQDetailskey: any) {
   // throw new Error('Method not implemented.');
   
  //if (this.quaterForm.invalid) {
    //this.showError = true;
    //this.errorMessage = 'Please fill in both fields.';
    //this.showTable = false;
    //return;

  //}
  

 //const quater = this.quaterForm.value.quarter;
    //const fyear = this.quaterForm.value.fyear;
    //const searchKey = `${quater} ${fyear}`;

    //const matched = this.quaterDetails.find(item =>
      //this.casingPipe.transform(item.quater, searchKey)
    //);

    //if (matched) {
      //this.selectedQDetails ={
        //quater: matched.quater
      //} ;
      //this.showTable = true;
      //this.showError = false;
    //} else {
      //this.showTable = false;
      //this.showError = true!;
     // this.errorMessage = 'Only the above mentioned quarter details are currently available';
   // }
  //}


  
//const matched = this.quaterForm.value.quarter;
  //const fyear = this.quaterForm.value.fyear;

  // Use custom pipe to format the key
  //const selectedQDetails = this.casingPipe.transform(quarter.toUpperCase(),fyear);

  // Call service to get details
  //const response = this.investorsService.getQDetails(this.selectedQDetails);

  //if (response) {
   // this.selectedQDetails = response;
   // this.showTable = true;
   // this.showError = false;
  //} else {
   // this.showTable = false;
    //this.showError = true;
    //this.errorMessage = 'Only the above mentioned quarter details are currently available'

//}
}