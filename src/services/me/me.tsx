export type UserResponse = {
  id: number;
  name: string;
  email: string;
  cpf: string;
  personal: boolean;
  createdAt: string;
  updatedAt: string;
};

type ResponseMe = {
  success: boolean;
  user: UserResponse;
};

export async function requestMe(token: string): Promise<UserResponse> {
  const res = await fetch("http://localhost:3000/users/me", {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    throw { status: res.status };
  }

  const data: ResponseMe = await res.json();
  
  return data.user;
}