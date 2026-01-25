import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css'
})
export class TodoComponent {

  task = signal<string>('');
  obj = {}
  taskList: { id: number, name: string }[] = [
    { id: 1, name: 'Task One' },
    { id: 2, name: 'Task Two' },
    { id: 3, name: 'Task Three' },
  ];

  selectedTask: any = {}

  addTask() {
    if (this.task().trim()) {
      const newTask = {
        id: this.taskList.length + 1,
        name: this.task().trim()
      };
      // this.taskList.push(newTask);
      this.taskList = [...this.taskList, newTask];
      this.task.set('');
    }
  }

  deleteTask(id: number) {
    this.taskList = this.taskList.filter(task => task.id !== id);
  }


  editTask(id: number) {
    this.selectedTask = this.taskList.find(task => task.id === id);

    if (this.selectedTask) {
      this.task.set(this.selectedTask.name); 
    }
  }

  saveTask() {
    this.taskList[this.selectedTask.id - 1] = { id: this.selectedTask.id, name: this.task() }
    this.task.set('');
  }
}