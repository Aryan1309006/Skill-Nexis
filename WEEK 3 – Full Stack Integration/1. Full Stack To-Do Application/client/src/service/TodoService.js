import api from "../lib/axios";

const getTodos = async () => {
    const response = await api.get("/todos/gettodos");
    return response.data.data;
};

const addTodo = async (todoData) => {
    const response = await api.post("/todos/addtodo", todoData);
    return response.data.data;
};

const updateTodo = async (id, todoData) => {
    const response = await api.put(`/todos/updatetodo/${id}`, todoData);
    return response.data.data;
};

const updateTodoStatus = async (id, completed) => {
    const response = await api.patch(`/todos/updatetodo/${id}`, { completed });
    return response.data.data;
};

const deleteTodo = async (id) => {
    const response = await api.delete(`/todos/deletetodo/${id}`);
    return response.data.data;
};

export default { getTodos, addTodo, updateTodo, updateTodoStatus, deleteTodo };
