import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080"
});

export const login = (user) => API.post("/users/login", user);

export const register = (user) => API.post("/users/register", user);

export const getGoals = (userId) => {
    if (!userId) {
        return API.get("/goals/all");
    }
    return API.get(`/goals/user/${userId}`);
};

export const createGoal = (goal) => API.post("/goals/create", goal);

// ADD THIS FUNCTION
export const deleteGoal = (id) => API.delete(`/goals/delete/${id}`);

export const updateTask = (task) => API.put(`/tasks/update/${task.id}`, task);