import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProjectsService {
  private readonly apiBase = 'https://jsonplaceholder.typicode.com';

  constructor(private readonly http: HttpClient) {}

  getProjects(): Observable<any[]> {
    return this.http.get<any[]>(this.apiBase + '/users');
  }

  getProject(id: number): Observable<any> {
    return this.http.get<any>(this.apiBase + '/users/' + id);
  }
}
