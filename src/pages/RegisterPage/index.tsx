import { useState } from "react";
import { useRegisterMutation } from "../../mutations/register";
import { Form } from "./styles";

export const RegisterPage = () => {
  const registerMutation = useRegisterMutation();
  const [userData, setUserData] = useState({});

  function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    registerMutation.mutate(userData as any);
  }

  return <div>
    <Form onSubmit={onSubmit}>
      <label htmlFor="name">name</label>
      <input type="text" name="name" value={(userData as any)["name"]}
        onChange={e => setUserData(data => ({
          ...data,
          "name": e.target.value,
        }))} />

      <label htmlFor="email">email</label>
      <input type="text" name="email" value={(userData as any)["email"]}
        onChange={e => setUserData(data => ({
          ...data,
          "email": e.target.value,
        }))} />

      <label htmlFor="password">password</label>
      <input type="text" name="password" value={(userData as any)["password"]}
        onChange={e => setUserData(data => ({
          ...data,
          "password": e.target.value,
        }))} />

      <label htmlFor="confirm-password">confirm-password</label>
      <input type="text" name="confirm-password" value={(userData as any)["confirmPassword"]}
        onChange={e => setUserData(data => ({
          ...data,
          "confirmPassword": e.target.value,
        }))} />

      <button type="submit">Cadastrar</button>
    </Form>
  </div>
}
