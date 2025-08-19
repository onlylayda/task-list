import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
// Angular Material imports
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';

export interface Task {
  id: number;
  title: string;
  description?: string;
  dueDate?: Date;
  status: 'todo' | 'inprogress' | 'done';
  createdDate: Date;
}

@Component({
  selector: 'app-list',
  imports: [
    CommonModule, 
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatChipsModule,
    DragDropModule
  ],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class List {
  newTaskTitle: string = '';
  newTaskDescription: string = '';
  newTaskDueDate: Date | null = null;
  private taskIdCounter = 1;

  todoTasks: Task[] = [];
  inProgressTasks: Task[] = [];
  doneTasks: Task[] = [];

  addTask() {
    if (this.newTaskTitle.trim()) {
      const newTask: Task = {
        id: this.taskIdCounter++,
        title: this.newTaskTitle.trim(),
        description: this.newTaskDescription.trim() || undefined,
        dueDate: this.newTaskDueDate || undefined,
        status: 'todo',
        createdDate: new Date()
      };
      
      this.todoTasks.push(newTask);
      this.clearForm();
    }
  }

  clearForm() {
    this.newTaskTitle = '';
    this.newTaskDescription = '';
    this.newTaskDueDate = null;
  }

  deleteTask(taskId: number, status: 'todo' | 'inprogress' | 'done') {
    switch (status) {
      case 'todo':
        this.todoTasks = this.todoTasks.filter(task => task.id !== taskId);
        break;
      case 'inprogress':
        this.inProgressTasks = this.inProgressTasks.filter(task => task.id !== taskId);
        break;
      case 'done':
        this.doneTasks = this.doneTasks.filter(task => task.id !== taskId);
        break;
    }
  }

  drop(event: CdkDragDrop<Task[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
      
      // Update task status based on the target container
      const movedTask = event.container.data[event.currentIndex];
      if (event.container.id === 'todo-list') {
        movedTask.status = 'todo';
      } else if (event.container.id === 'inprogress-list') {
        movedTask.status = 'inprogress';
      } else if (event.container.id === 'done-list') {
        movedTask.status = 'done';
      }
    }
  }

  isOverdue(task: Task): boolean {
    if (!task.dueDate) return false;
    return new Date() > task.dueDate && task.status !== 'done';
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('tr-TR');
  }
}
