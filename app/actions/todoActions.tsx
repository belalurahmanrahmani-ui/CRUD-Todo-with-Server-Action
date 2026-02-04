
"use server"
import { revalidatePath } from "next/cache"
export type Todo = {
  id:number;
  text:string;
  completed:boolean;

}
let todos:Todo[] = []

export async function addTodo(text:string) {
  todos.push({
    id:Date.now(),
    text,
    completed:false
  })
  revalidatePath("/")
}

export async function getTodos():Promise<Todo[]> {
  return todos;
}

export async function deleteTodo(id:number) {
  todos = todos.filter(todo => todo.id !== id )
  revalidatePath("/")
  
}
export async function updateTodo(id:number,newText:string) {
  const todo = todos.find(todo => todo.id === id)
  if(todo){
    todo.text = newText
  }

  revalidatePath("/")
}

export async function toggleTodo(id:number) {
  const todo = todos.find(todo => todo.id === id)

  if(todo){
    todo.completed = !todo.completed;
  }
  revalidatePath("/")
  
}