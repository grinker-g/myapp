import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { log } from "console";
import { ToastrService } from "ngx-toastr";
import { Observable, throwError } from "rxjs";
import { catchError } from "rxjs/operators";

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
    constructor(private toast: ToastrService){}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    return next.handle(req).pipe(

      catchError((error: HttpErrorResponse) => {
            console.log(req.responseType);
            if (error.status === 404){
                this.toast.error("Cannot find what you want")
                console.log(error)
                
                return [];
            } else if ( error.status === 500){
                return throwError(() => error.message)
            }

        return throwError(() => error);
      })
    );
  }
}