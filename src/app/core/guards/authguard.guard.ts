import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthStore } from 'src/app/store/auth/auth.store';

@Injectable({
  providedIn: 'root'
})
export class AuthguardGuard implements CanActivate {
  constructor(private store: AuthStore, private router: Router) {
  }

  //TODO: implementare il check sui rouli, usare un decoratore per definire i ruoli richiesti per ogni rotta e implementare la logica di controllo in questo guard
  canActivate(): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    if (this.store.snapshot.token) {
      return true;
  }else {
    this.router.navigate(['/login']);
    return false;
  }
}
}
