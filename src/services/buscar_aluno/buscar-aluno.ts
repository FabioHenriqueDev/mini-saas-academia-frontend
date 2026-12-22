import type { UserResponse } from "../me/me";

type SearchStudentResponse = {
  success: boolean;
  user: UserResponse;
};

export async function requestStudentByCpf(
  cpf: string,
  token: string,
): Promise<UserResponse> {
  const response = await fetch(
    `http://localhost:3000/users/cpf/${encodeURIComponent(cpf)}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  if (response.status === 401) {
    throw new Error("Sua sessão expirou. Entre novamente para continuar.");
  }
  if (response.status === 403) {
    throw new Error("Você não tem permissão para consultar este aluno.");
  }
  if (response.status === 404) {
    throw new Error("Nenhum aluno foi encontrado com esse CPF.");
  }
  if (!response.ok) {
    throw new Error("Não foi possível buscar o aluno. Tente novamente.");
  }

  const data: SearchStudentResponse = await response.json();

  return data.user;
}
