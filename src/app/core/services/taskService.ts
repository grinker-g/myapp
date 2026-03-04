import {Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Observable} from 'rxjs';
import {Task} from '../../shared/models/task';

@Injectable()
export class TaskService {
  constructor(private httpClient: HttpClient) {}
  apiUrl = 'http://localhost:3000/tasks';
  getTasks(): Observable<Task[]> {
    return this.httpClient.get<Task[]>(this.apiUrl);
  }
  addTask(task: Task): Observable<Task> {
    return this.httpClient.post<Task>(this.apiUrl, task);
  }
  updateTask(task: Task): Observable<Task> {
    const url = `${this.apiUrl}/${task.id}`;
    return this.httpClient.put<Task>(url, task);
  }

}
