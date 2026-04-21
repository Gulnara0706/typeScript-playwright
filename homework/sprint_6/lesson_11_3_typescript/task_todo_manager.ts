interface TodoItem {
  id: number;
  title: string;
  isCompleted: boolean;
}

type TodoList = TodoItem[];
type TodoId = number;

let nextTodoId: TodoId = 1;
function createTodo(title: string): TodoItem {
  const toDo: TodoItem = {
    id: nextTodoId,
    title: title,
    isCompleted: false,
  };
  nextTodoId++;
  return toDo;
}

function completeTodo(toDo: TodoItem): TodoItem {
  return {
    id: toDo.id,
    title: toDo.title,
    isCompleted: false,
  };
}

function fail(message: string): never {
  throw new Error(message);
}

function parseToDo(input: unknown): TodoItem {
  if (typeof input !== 'object' || input === null) {
    fail('Input must be a non-null object');
  }

  const data = input as any;

  if (typeof data.title !== 'string') {
    fail('Field "title" must be a string');
  }

  const title: string = data.title;

  let isCompleted: boolean = false;
  if ('isCompleted' in data && typeof data.isCompleted === 'boolean') {
    isCompleted = data.isCompleted;
  }

  const id = nextTodoId;
  nextTodoId++;

  return { id, title, isCompleted };
}
