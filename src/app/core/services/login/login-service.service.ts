import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LoginRequest } from '../../model/loginRequest';
import { User } from '../../model/user';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginServiceService {

  constructor(private client: HttpClient) {

   }
   baseUrl: string =  'http://localhost:3000/';
   //TODO: implement the logout functionality that clears the user data from the store and redirects to the login page (should be used everywhere)   
login(request: LoginRequest):Observable<User>{
    return this.client.get<User>(this.baseUrl + 'users/' + request.id); 
   }
}
