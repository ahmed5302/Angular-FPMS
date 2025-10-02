import { Injectable } from "@angular/core"
import {
  type HttpRequest,
  type HttpHandler,
  type HttpEvent,
  type HttpInterceptor,
  HttpResponse,
} from "@angular/common/http"
import type { Observable } from "rxjs"
import { tap } from "rxjs/operators"

@Injectable()
export class LoggingInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const startTime = Date.now()

    console.log(`[HTTP Request] ${request.method} ${request.url}`)
    console.log("[HTTP Request] Headers:", request.headers)

    return next.handle(request).pipe(
      tap({
        next: (event) => {
          if (event instanceof HttpResponse) {
            const elapsedTime = Date.now() - startTime
            console.log(`[HTTP Response] ${request.method} ${request.url} - ${event.status} (${elapsedTime}ms)`)
            console.log("[HTTP Response] Body:", event.body)
          }
        },
        error: (error) => {
          const elapsedTime = Date.now() - startTime
          console.error(`[HTTP Error] ${request.method} ${request.url} - ${error.status} (${elapsedTime}ms)`)
          console.error("[HTTP Error] Details:", error)
        },
      }),
    )
  }
}
