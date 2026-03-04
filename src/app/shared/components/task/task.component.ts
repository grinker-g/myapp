import {Component, Input, ElementRef, OnInit, Output} from '@angular/core';
import {Task} from '../../models/task';
import {EventEmitter} from '@angular/core';
@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css']
})
export class TaskComponent implements OnInit {

  constructor(private  ele: ElementRef) {
  }

  @Input() task !: Task;
  @Input() loggedUser !: string;
  @Output() start: EventEmitter<Task> = new EventEmitter();
  @Output() complete: EventEmitter<Task> = new EventEmitter();
  onStart() {
    this.task.status = 'pending';
    this.ele.nativeElement.classList.add('pending');
    this.start.emit(this.task);
  }
  onComplete() {
    this.task.status = 'completed';
    this.ele.nativeElement.classList.remove('completed');
    this.complete.emit(this.task);
  }
  isLoggedUser() {
    return this.task.user === this.loggedUser;
  }
  isCompleted() {
    return this.task.status === 'completed';
  }
  isPending() {
    return this.task.status === 'pending';
  }
  isTodo() {
    return this.task.status === 'todo';
  }
  ngOnInit() {
  }

}
