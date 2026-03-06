import { Component, OnInit } from '@angular/core';
import { AuthStore } from 'src/app/store/auth/auth.store';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor( private store: AuthStore) { }

  loggedUser$ = this.store.snapshot.username;
  isLoggedIn$: boolean = false;

  ngOnInit() {
    this.isLoggedIn$ = !!this.store.snapshot.token;
  }
  handleLogin(loginRequest: any) {
    console.log('Login request received in HomeComponent:', loginRequest);
    // Here you can add logic to handle the login request, such as calling an authentication service
  }

}
