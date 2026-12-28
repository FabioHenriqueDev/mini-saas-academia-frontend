type CreateExercisePayload = {
    cpf_user: string;
    exercise_name: string;
    description: string;
    series: number;
    repetitions: number;
}

type Exercise = {
  id: number;
  exerciseName: string;
  description: string;
  series: number;
  repetitions: number;
  createdAt: string;
  updatedAt: string;
  idUser: number;
  idPersonal: number;
}

type CreateExerciseResponse = {
  success: boolean;
  exercise: Exercise;
}


export async function requestCreateExercise(payload: CreateExercisePayload, token: string): Promise<CreateExerciseResponse> { 
    const response = await fetch("http://localhost:3000/exercises", {
        method: "POST",
        headers: {
            'Authorization': `Bearer ${token}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload),
    });

    console.log("Resposta recebida:", response.status);

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Erro ao criar exercício.");
    }

    const data: CreateExerciseResponse = await response.json();
    
    console.log("Dados da API:", data);
    
    return data;
}