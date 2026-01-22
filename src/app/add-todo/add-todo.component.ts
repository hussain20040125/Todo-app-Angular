import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { TodoComponent } from "../todo/todo.component";
@Component({
  selector: 'app-add-todo',
  imports: [ReactiveFormsModule, TodoComponent],
  templateUrl: './add-todo.component.html',
  styleUrl: './add-todo.component.css'
})

export class AddTodoComponent {
  private fb = new FormBuilder();
  todoForm = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required]
  })

  formData: Array<object> = [];
  submit(data: object) {
    this.formData.push(data);
    this.todoForm.reset();

  }



}