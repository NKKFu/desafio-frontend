import { useState } from "react";
import { Form } from "./styles";
import { useLoginMutation } from "../../mutations/login";

export const LoginPage = () => {
  const loginMutation = useLoginMutation();
  const [userData, setUserData] = useState({});

  function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    loginMutation.mutate(userData as any);
  }

  return <div>
    <Form onSubmit={onSubmit}>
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

      <button type="submit">Cadastrar</button>
    </Form>
  </div>
}
