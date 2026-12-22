import { Bot } from "lucide-react";
import MemberPage from "../member/MemberPage";

export default function NutritionistPage() {
  return (
    <MemberPage
      title="IA nutricionista"
      description="Em breve, um espaço para apoiar sua jornada de nutrição."
      icon={Bot}
      eyebrow="NUTRIÇÃO"
      emptyTitle="Orientação nutricional"
      emptyDescription="A experiência com a IA nutricionista estará disponível em breve."
    />
  );
}
