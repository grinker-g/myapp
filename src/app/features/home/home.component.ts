import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }
  handleLogin(loginRequest: any) {
    console.log('Login request received in HomeComponent:', loginRequest);
    // Here you can add logic to handle the login request, such as calling an authentication service
  }

}
