import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoComponent } from "./todo/todo.component";
import { AddTodoComponent } from "./add-todo/add-todo.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TodoComponent, AddTodoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Todo-App';
}
