import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LoginRequest } from '../../model/loginRequest';

@Injectable({
  providedIn: 'root'
})
export class LoginServiceService {

  constructor(private client: HttpClient) {

   }
   baseUrl: string =  'http://localhost:3000/';
//TODO: implement request that sends the login request
//TODO: implement the auth storage that stores the token and user info
//TODO: implement the auth guard that checks if the user is logged in and has the right role to access a route
//TODO: protect the routes that require authentication and authorization (employee list, modify employee info)
   login(request: LoginRequest){
    this.client;
   }
}
