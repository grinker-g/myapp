import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Task} from '../../models/task';
import {TaskComponent} from '../task/task.component';
import {HttpClient} from '@angular/common/http';
import {TaskService} from '../../../core/services/taskService';
import {Subscription} from 'rxjs';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit, OnDestroy {
  constructor(private taskService: TaskService) {
  }
  tasks!: Task[];
  loggedUser: string = 'Gino';
  openSub!: Subscription;

  retrieveData(){
    this.openSub = this.taskService.getTasks().subscribe((data) => this.tasks = data);
  }
  updateTask(task: Task) {
    this.taskService.updateTask(task).subscribe(() => this.retrieveData());
  }

  ngOnInit() {
    this.retrieveData();
  }
  ngOnDestroy() {
    console.log('Destroying TaskListComponent');
    this.openSub.unsubscribe();
  }

}
