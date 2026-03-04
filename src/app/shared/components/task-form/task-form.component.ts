import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {Task} from '../../models/task';
import {TaskService} from '../../../core/services/taskService';
import {ActiveToast, ToastRef, ToastrService} from 'ngx-toastr';
import {takeUntil} from 'rxjs/internal/operators';
import {Subject} from 'rxjs';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent implements  OnDestroy {
  private loggedUser = 'grinker';
  @Output() save: EventEmitter<Task> = new EventEmitter();
  private destroy$ = new Subject<any>();
  constructor(private taskService: TaskService, private toastService: ToastrService) {
  }

  error: string | null = null;

  taskForm = new FormGroup({
    title: new FormControl(null, [Validators.required, Validators.minLength(3)]),
    description: new FormControl('', [Validators.required]),
    status: new FormControl(null, [Validators.required]),
  });

  hasError() {
    return this.taskForm.value.status === null;
  }

  onSave() {
    const newTask = {
      id: this.taskForm.value.title + this.taskForm.value.description,
      title: this.taskForm.value.title,
      description: this.taskForm.value.description,
      status: this.taskForm.value.status,
      user: this.loggedUser
    };
    this.taskService.addTask(newTask)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
      next: (data) => {
        this.save.emit(data);
      },
      error: (err) => {
        this.toastService.error('Error adding task', err);
        this.error = 'Errore durante il salvataggio del task';
      },
      complete: () => {
        this.toastService.success('Task added successfully', 'Success', {closeButton: true});
        this.error = null;
      }
    });
    this.taskForm.reset();
  }


  undo() {
    this.taskForm.reset();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

}
