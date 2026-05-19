import { useMutation } from "@tanstack/react-query";
import { UserApi } from "../api/user";
import type { UserLoginDTORequest } from "../types/UserLoginDto";
import { useNavigate } from "react-router-dom";

export const useLoginMutation = () => {
    const navigate = useNavigate();

    return useMutation({
        mutationKey: ['user-login'],
        mutationFn: async (data: UserLoginDTORequest) => {
            const response = await UserApi.login(data);
            localStorage.setItem('accessToken', response.data.accessToken);
            localStorage.setItem('userData', JSON.stringify(response.data));
            return response;
        },
        onSettled: () => navigate('/home'),
    })
}
