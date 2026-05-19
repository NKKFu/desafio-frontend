export type UserLoginDTORequest = {
    email: string;
    password: string;
}

export type UserLoginDTOResponse = {
  id: string; // "0d96e85d-7f8b-4fcc-90ec-38eb98630aa8",
  name: string; // "teste",
  balance: number; // 1000,
  currency: string; // "BRL",
  accessToken: string; // "b2a29b26-03b6-4771-a2bf-076c37a76f7f"
}
