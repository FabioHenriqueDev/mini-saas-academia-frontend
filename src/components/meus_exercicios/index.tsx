import { Dumbbell } from "lucide-react";
import MemberPage from "../member/MemberPage";

export default function MyExercisesPage() {
  return (
    <MemberPage
      title="Meus exercícios"
      description="Acompanhe seus exercícios e treinos em um só lugar."
      icon={Dumbbell}
      eyebrow="TREINOS"
      emptyTitle="Sua área de exercícios"
      emptyDescription="Seus exercícios aparecerão aqui assim que essa área estiver integrada."
    />
  );
}
