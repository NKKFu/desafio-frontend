import { api } from "../configs/axios";
import type { UserLoginDTORequest, UserLoginDTOResponse } from "../types/UserLoginDto";
import type { UserRegisterDTO } from "../types/UserRegisterDto";

export const UserApi = {
    register: (userData: UserRegisterDTO) => api.post<void>("/register", userData),
    login: (userData: UserLoginDTORequest) => api.post<UserLoginDTOResponse>("/login", userData),
    getBalance: () => api.get("/my-transactions"),
}