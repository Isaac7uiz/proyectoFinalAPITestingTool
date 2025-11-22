export interface ApiRequest {
    url: string;
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    headers: { key: string; value: string }[];  // Array para facilitar la iteración en el HTML
    body?: any; //// El usuario escribe el body como texto (JSON), luego se parsea
}
