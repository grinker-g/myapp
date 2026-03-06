import { Inject, Injectable } from "@angular/core";
import { LoginRequest } from "src/app/core/model/loginRequest";
import { LoginServiceService } from "src/app/core/services/login/login-service.service";
import { AuthStore } from "src/app/store/auth/auth.store";

@Injectable({ providedIn: 'root' })
export class AuthFacade {
    constructor(private store: AuthStore, private api: LoginServiceService) { }

    public login(request: LoginRequest){
        this.api.login(request).subscribe(res => {
            this.store.setUsername(res.username);
            this.store.setToken(res.token);
        });
    }
}