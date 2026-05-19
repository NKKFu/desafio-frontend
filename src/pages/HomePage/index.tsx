import { useEffect, useState } from "react"
import type { UserLoginDTOResponse } from "../../types/UserLoginDto";
import { SubmitBetForm } from "../../components/SubmitBetForm";

export const HomePage = () => {
    const [userData, setUserData] = useState<UserLoginDTOResponse>({
        id: "", // "0d96e85d-7f8b-4fcc-90ec-38eb98630aa8",
        name: "", // "teste",
        balance: 0, // 1000,
        currency: "", // "BRL",
        accessToken: "", // "b2a29b26-03b6-4771-a2bf-076c37a76f7f"
    });

    const historicalBets = ['a']

    useEffect(() => {
        setUserData(JSON.parse(localStorage.getItem('userData') as string) as UserLoginDTOResponse);
    }, [])

    return <div>
        <p>id: {userData.id}</p>
        <p>name: {userData.name}</p>
        <p>balance: {userData.balance}</p>
        <p>currency: {userData.currency}</p>
        <p>accessToken: {userData.accessToken}</p>

        <hr />

        <h3>Apostar</h3>

        <SubmitBetForm />

        <hr />

        <h3>Histórico de Apostas</h3>

        {historicalBets.map(x => {
            return <p>[]</p>
        })}
    </div>
}