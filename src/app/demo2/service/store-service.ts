import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

export interface Store {
  id: string;
  data: string;
  time: string;
}

@Injectable({
  providedIn: 'root',
})
export class StoreService {
  private http = inject(HttpClient);

  getAll$(): Observable<Store[]> {
    console.log('getAll$');
    return this.http.get<Store[]>('/store/items');
  }

  getById$(id: string): Observable<Store> {
    return this.http.get<Store>(`/store/items/${id}`);
  }

  update$(id: string, data: string): Observable<Store> {
    return this.http.put<Store>(`/store/items/${id}`, { data });
  }

  deleteById$(id: string): Observable<{ ok: boolean }> {
    return this.http.delete<{ ok: boolean }>(`/store/items/${id}`);
  }

  save$(data: string): Observable<Store> {
    return this.http.post<Store>('/store/save', { data });
  }
}
