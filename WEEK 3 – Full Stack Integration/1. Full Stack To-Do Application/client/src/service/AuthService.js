import api, { getStoredToken } from "../lib/axios";

const register = async (userData) => {
    const response = await api.post("/users/register", userData);
    return response.data;
};

const login = async (userData, { remember = true } = {}) => {
    const response = await api.post("/users/login", userData);
    const token = response.data?.data?.token;

    if (typeof token !== "string" || !token) {
        throw new Error("Login response did not include an authentication token.");
    }

    localStorage.removeItem("token");
    sessionStorage.removeItem("token");

    if (remember) {
        localStorage.setItem("token", token);
    } else {
        sessionStorage.setItem("token", token);
    }

    return response.data;
};

const logout = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
};

const hasToken = () => Boolean(getStoredToken());

const getCurrentUser = async () => {
    const response = await api.get("/users/profile");
    return response.data.data;
};

export default { register, login, logout, hasToken, getCurrentUser };
