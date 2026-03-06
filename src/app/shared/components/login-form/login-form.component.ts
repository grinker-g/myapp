import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { LoginServiceService as LoginService } from 'src/app/core/services/login/login-service.service';
import { LoginRequest } from '../../../core/model/loginRequest';
import { AuthStore } from 'src/app/store/auth/auth.store';
import { AuthFacade } from 'src/app/features/facade/auth.facade';
import { take, takeUntil } from 'rxjs/internal/operators';
import { Subject } from 'rxjs';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.css']
})
export class LoginFormComponent implements OnInit, OnDestroy {
loginForm: FormGroup;
destroy$: Subject<any> = new Subject<any>();
request: LoginRequest = {
  id: '',
  username: '',
  password: ''
};

  constructor(private facade: AuthFacade, 
    private store: AuthStore,
   private router : Router) {
    this.loginForm = new FormGroup({
      id: new FormControl(''),
      username: new FormControl(''),
      password: new FormControl('')
    });
   }
   loggedUser$ = this.store.username$;

  ngOnInit(): void {
      
  }
  onSubmit() {
    this.facade.login(this.loginForm.value);
    
    this.store.store$.pipe(
      takeUntil(this.destroy$) 
    ).subscribe();
    this.loginForm.reset();
    this.router.navigate(['/employees']);
    
  }
  ngOnDestroy(): void {
    this.destroy$.next(); 
    this.destroy$.complete();
  }
}
