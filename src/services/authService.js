import api from "./api";

const login = async (loginData) => {

    const response = await api.post(

        "/auth/login",

        loginData
    );

    return response.data;
};
const logout = async () => {

    const response = await api.post(
        "/auth/logout"
    );

    return response.data;
};

const authService = {

    login,
    logout
};

export default authService;