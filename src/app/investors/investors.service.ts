import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { Observable, of } from 'rxjs';
import {Quarterinfo} from './Quarterinfo';

@Injectable({
  providedIn: 'root'
})
export class InvestorsService {

  //Inject the HttpClient object to the constructor
  constructor(private http:HttpClient) { }

 // getQDetails(selectedQDetails: string):Observable<Quarterinfo[]> {
    //make a GET call to  "http://localhost:3000/quaterInfo"
   // return of([]);
 //return this.http.get<Quarterinfo>(`http://localhost:3000/${selectedQDetails}`);
 
 //getAllQuaterDetails(): Observable<Quaterinfo[]> {
   // return this.http.get<Quaterinfo[]>('http://localhost:3000/quaterInfo');

  }
//}
