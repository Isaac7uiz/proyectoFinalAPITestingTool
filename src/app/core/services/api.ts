import { HttpClient, HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiRequest } from '../../shared/interfaces/api-request';
import { catchError, map, Observable, of } from 'rxjs';
import { ApiResponse } from '../../shared/interfaces/api-response';

@Injectable({
  providedIn: 'root',
})
export class Api {
  private http = inject(HttpClient);

  /**
   * Ejecuta una petición HTTP genérica basada en la configuración del usuario.
   */
  sendRequest(request: ApiRequest): Observable<ApiResponse> {
    const startTime = performance.now();
    // 1. Preparar Headers
    let headers = new HttpHeaders();
    request.headers.forEach(h => {
      if (h.key && h.value) {
        headers = headers.set(h.key, h.value);
      }
    });

    // Preparar body (Parsear JSON si es necesario)
    let body: any = null;
    if (request.body && ['POST', 'PUT', 'PATCH'].includes(request.method)) {
      try {
        body = JSON.parse(request.body);
      } catch (e) {
        console.warn('El body no es un JSON válido, se enviará como texto plano.');
        body = request.body;
      }
    }

    // Ejecutar la petición Genérica
    return this.http.request(request.method, request.url, {
      body: body,
      headers: headers,
      observe: 'response' // Necesario para obtener status y headers
    }).pipe(
      // CASO A: Éxito (Status 2xx)
      map((res: HttpResponse<any>) => {
        const endTime = performance.now();
        return {
          status: res.status,
          statusText: res.statusText,
          time: Math.round(endTime - startTime),
          data: res.body,
          headers: this.parseHeaders(res.headers),
          error: false
        };
      }),
      // CASO B: Error HTTP (4xx, 5xx) o Error de Red
      catchError((err: HttpErrorResponse) => {
        const endTime = performance.now();
        const isNetworkError = err.status === 0; // Error de CORS o sin internet

        return of({
          status: err.status || 0,
          statusText: err.statusText || (isNetworkError ? 'Error de Red / CORS' : 'Error Desconocido'),
          time: Math.round(endTime - startTime),
          data: err.error || null,
          headers: this.parseHeaders(err.headers),
          error: true
        });
      })
    );
  }

  // Helper para convertir HttpHeaders a un objeto simple de JS
  private parseHeaders(headers: HttpHeaders): any {
    const result: any = {};
    headers.keys().forEach(key => {
      result[key] = headers.get(key);
    });
    return result;
  }
}
