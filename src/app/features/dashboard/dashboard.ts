import { Component, inject, OnInit } from '@angular/core';
import { RequestEditor } from '../request-editor/request-editor';
import { ResponseViewer } from '../response-viewer/response-viewer';
import { CommonModule } from '@angular/common';
import { Api } from '../../core/services/api';
import { ApiRequest } from '../../shared/interfaces/api-request';
import { ApiResponse } from '../../shared/interfaces/api-response';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RequestEditor, ResponseViewer],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private apiService = inject(Api);

  // Estado de la aplicación
  currentResponse: ApiResponse | null = null;
  isLoading: boolean = false;

  handleRequest(request: ApiRequest) {
    this.isLoading = true;
    this.currentResponse = null; // Limpiar respuesta anterior

    this.apiService.sendRequest(request).subscribe({
      next: (response) => {
        this.currentResponse = response;
        this.isLoading = false;
      },
      error: (err) => {
        // Este bloque usualmente no se ejecuta gracias al catchError del servicio,
        console.error('Error crítico: ', err);
        this.isLoading = false;
      }
    });
  }
}