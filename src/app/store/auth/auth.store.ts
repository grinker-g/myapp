import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { AuthState } from "./state/auth.state";
import { map } from "rxjs/internal/operators";
import { initialAuthState as initialState } from "./state/initial.state";

@Injectable({ providedIn: 'root' })
export class AuthStore {
    private _store$ : BehaviorSubject<AuthState> = new BehaviorSubject<AuthState>(initialState);

    readonly store$ = this._store$.asObservable()
    readonly username$ = this._store$.pipe(map(s => s.username));
    readonly token$ = this._store$.pipe(map(s => s.token));

    get snapshot(): AuthState {
        return this._store$.getValue();
    }
    setUsername(username: string) {
        this.setState({ username });
    }
    setToken(token: string) {
        this.setState({ token });
    }
    reset() {
        this.setState({ username: null, token: null });
    }

    private setState(newState: Partial<AuthState>) {
        this._store$.next({...this.snapshot, ...newState});
    }
}