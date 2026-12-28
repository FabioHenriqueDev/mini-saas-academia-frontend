export type Exercise = {
  id: number;
  exercise_name: string;
  description: string;
  series: number;
  repetitions: number;
  createdAt: string;
  updatedAt: string;
  id_user: number;
  id_personal: number;
};

type ExercisesResponse = {
  success?: boolean;
  exercises?: Exercise[];
  exercise?: Exercise[];
  data?: Exercise[] | { exercises?: Exercise[] };
};

export async function requestGetExercises(
  token: string,
): Promise<Exercise[]> {
  const response = await fetch(
    `http://localhost:3000/exercises`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      },
    },
  );

  if (response.status === 401) {
    throw new Error("Sua sessão expirou. Entre novamente para continuar.");
  }
  if (response.status === 403) {
    throw new Error("Você não tem permissão para consultar estes exercícios.");
  }
  if (response.status === 404) {
    throw new Error("Nenhum exercício foi encontrado para este CPF.");
  }
  if (!response.ok) {
    throw new Error("Não foi possível buscar os exercícios. Tente novamente.");
  }

  const data: ExercisesResponse | Exercise[] = await response.json();

  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data.exercises)) {
    return data.exercises;
  }

  if (Array.isArray(data.exercise)) {
    return data.exercise;
  }

  if (data.data) {
    if (Array.isArray(data.data)) {
      return data.data;
    }
    if (Array.isArray(data.data.exercises)) {
      return data.data.exercises;
    }
  }

  return [];
}
