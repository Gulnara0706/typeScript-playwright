interface TodoItem {
  id: number;
  title: string;
  isCompleted: boolean;
}

type TodoList = TodoItem[];
type TodoId = number;

//createTodo(title):
//
// Функция должна создавать и возвращать новый объект TodoItem
// id берётся из внутреннего счётчика nextTodoId, затем счётчик увеличивается на 1
// isCompleted по умолчанию false

function createTodo(title: string): TodoItem {
  let nextTodoId: TodoId = 1;
  const toDo: TodoItem = {
    id: nextTodoId,
    title: title,
    isCompleted: false,
  };
  nextTodoId++;
  return toDo;
}
