import { Component, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { AddTodoComponent } from "../add-todo/add-todo.component";
import { TodoItemComponent } from "../todo-item/todo-item.component";

@Component({
  selector: 'app-todo',
  imports: [AddTodoComponent, TodoItemComponent],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css'
})
export class TodoComponent {
[x: string]: any;
todo = input();
  data:Array<{title:string, description:string}> = [
  {
    title: 'God of War',
    description: 'An action-adventure game developed by Santa Monica Studio and published by Sony Interactive Entertainment.',
  
  },
  {
    title: 'The Last of Us',
    description: 'A post-apocalyptic action-adventure game developed by Naughty Dog and published by Sony Computer Entertainment.'
  },
  {
    title: 'Red Dead Redemption 2',
    description: 'An action-adventure game developed by Rockstar Games and published by Rockstar Games.'
  },
  {
    title: 'Cyberpunk 2077',
    description: 'An open-world, action-adventure story developed by CD Projekt Red and published by CD Projekt.' 
  },
  {
    title: 'Horizon Zero Dawn',
    description: 'An action role-playing game developed by Guerrilla Games and published by Sony Interactive Entertainment.'
  }
];  

 
// addTodo() {
//     this.data.push({
//       title: 'Elden Ring',
//       description: 'An action role-playing game developed by FromSoftware.'
//     });
//   }

}
