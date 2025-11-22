import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ApiResponse } from '../../shared/interfaces/api-response';

@Component({
  selector: 'app-response-viewer',
  imports: [CommonModule],
  templateUrl: './response-viewer.html',
  styleUrl: './response-viewer.css',
})
export class ResponseViewer {
  @Input() response : ApiResponse | null = null;
  @Input() loading: boolean = false;
  @Input() error: string | null = null // Para errores graves de red antes de tener respuesta


}
