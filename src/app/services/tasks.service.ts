import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TasksService {
private readonly apiBase = 'https://jsonplaceholder.typicode.com';

  constructor(private readonly http: HttpClient) {}

  getTasksByProjectId(idProject:string): Observable<any[]> {
    return this.http.get<any[]>(this.apiBase + '/todos?userId='+idProject);
  }
}
