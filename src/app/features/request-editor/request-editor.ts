import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiRequest } from '../../shared/interfaces/api-request';

@Component({
  selector: 'app-request-editor',
  imports: [CommonModule, FormsModule],
  templateUrl: './request-editor.html',
  styleUrl: './request-editor.css',
})
export class RequestEditor {
  @Output() requestSent = new EventEmitter <ApiRequest>();

  // Estado del formulario
  activeTab: 'PARAMS' | 'HEADERS' | 'BODY' = 'BODY';

  request: ApiRequest = {
    url: 'https://jsonplaceholder.typicode.com/todos/1', // Valor por defecto para probar rápido
    method: 'GET',
    headers: [
      { key: 'Content-Type', value: 'application/json' },
      { key: 'Accept', value: 'application/json' }
    ],
    body: '{\n  "title": "foo",\n  "body": "bar",\n  "userId": 1\n}'
  };

  methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

  // Métodos para la gestión de Headers
  addHeader() {
    this.request.headers.push({ key: '', value: '' });
  }
   removeHeader(index: number) {
    this.request.headers.splice(index, 1);
  }

  //Acción de enviar 
  onSend() {
    // Validar URL
    if (!this.request.url) return;
    this.requestSent.emit(this.request);
  }
}
