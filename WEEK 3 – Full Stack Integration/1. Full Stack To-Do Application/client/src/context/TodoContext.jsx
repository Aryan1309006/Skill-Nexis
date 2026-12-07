
import { createContext, useContext, useEffect, useState } from "react";
import TodoService from "../service/TodoService";

const TodoContext = createContext(null);

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTodos = async () => {
    setLoading(true);
    setError(null);
    try {
      const currentTodos = await TodoService.getTodos();
      const normalized = Array.isArray(currentTodos) ? currentTodos : [];
      setTodos(normalized);
      return normalized;
    } catch (requestError) {
      setError(requestError);
      throw requestError;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    const loadTodos = async () => {
      try {
        const currentTodos = await TodoService.getTodos();
        if (active) {
          setTodos(Array.isArray(currentTodos) ? currentTodos : []);
        }
      } catch (requestError) {
        if (active) setError(requestError);
      } finally {
        if (active) setLoading(false);
      }
    };

    Promise.resolve().then(loadTodos);
    return () => {
      active = false;
    };
  }, []);

  const addTodo = async (todoData) => {
    const newTodo = await TodoService.addTodo(todoData);
    setTodos((currentTodos) => [...currentTodos, newTodo]);
    return newTodo;
  };

  const updateTodo = async (id, todoData) => {
    const updatedTodo = await TodoService.updateTodo(id, todoData);
    setTodos((currentTodos) =>
      currentTodos.map((todo) => (todo._id === id ? updatedTodo : todo)),
    );
    return updatedTodo;
  };

  const updateTodoStatus = async (id, completed) => {
    const updatedTodo = await TodoService.updateTodoStatus(id, completed);
    setTodos((currentTodos) =>
      currentTodos.map((todo) => (todo._id === id ? updatedTodo : todo)),
    );
    return updatedTodo;
  };

  const deleteTodo = async (id) => {
    const result = await TodoService.deleteTodo(id);
    setTodos((currentTodos) => currentTodos.filter((todo) => todo._id !== id));
    return result;
  };

  return (
    <TodoContext.Provider
      value={{ todos, loading, error, fetchTodos, addTodo, updateTodo, updateTodoStatus, deleteTodo }}
    >
      {children}
    </TodoContext.Provider>
  );
};

// Keep the hook with its provider so todo context stays in this single file.
// eslint-disable-next-line react-refresh/only-export-components
export const useTodos = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos must be used within a TodoProvider.");
  }
  return context;
};