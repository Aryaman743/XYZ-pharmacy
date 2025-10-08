import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'checkcasing'
})
export class CheckcasingPipe implements PipeTransform {

 // transform(value:string, args?: any): any {
    
    //convert quater to uppercase and then combine the quater and year entered 
     // transform(quarter: string, year: number):any{
  
    // Convert quarter to uppercase and combine with year
   // return quarter.toUpperCase() + year;

   // return 
   
transform(value: string, compareTo: string): boolean {
    return value?.toLowerCase() === compareTo?.toLowerCase();

    
  }

}
