import Button from "../../components/share/Button";
import Card from "../../features/mission/ui/Card";
import { Zap } from "lucide-react";
import TodayWriteCard from "../../features/mission/ui/TodayWrite";

function HomePage() {
  return (
    <div className="py-8 px-4">
      <Card />

      <Button className="bg-[var(--color-button-primary)] mb-4  text-white text-sm shadow-lg w-[100%]">
        <Zap size={15} color="#ffffff" />
        다른 난이도로 도전 해보고 싶다면 여길 누르세요
      </Button>

      <TodayWriteCard />
    </div>
  );
}

export default HomePage;
