import { useMutation } from "@tanstack/react-query";
import { UserApi } from "../api/user";
import type { UserRegisterDTO } from "../types/UserRegisterDto";
import { useNavigate } from "react-router-dom";

export const useRegisterMutation = () => {
    const navigate = useNavigate();
    
    return useMutation({
        mutationKey: ['user-registration'],
        mutationFn: async (data: UserRegisterDTO) => {
            return UserApi.register(data);
        },
        onSettled: () => navigate('/login'),
    })
}
