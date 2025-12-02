import { useNavigate } from "react-router-dom";
import Button from "../../components/share/Button";

function JounalPage() {
  const navigate = useNavigate();

  const handleNav = (type: string) => {
    if (type === "MISSION") {
      navigate("/missions");
    } else if (type === "EMOTIONS") {
      navigate("/journal/emotions");
    }
  };
  return (
    <div className="p-4 flex flex-col gap-4">
      <Button
        onClick={() => handleNav("MISSION")}
        className="mt-2 w-[100%] h-18 text-xl bg-[#B7D8BE] text-white"
      >
        한걸음 기록
      </Button>
      <Button
        onClick={() => handleNav("EMOTIONS")}
        className="mt-2 w-[100%] h-18 text-xl bg-[var(--color-button-green)] text-white"
      >
        감정일기
      </Button>

      {/* <Button className=" w-[100%] h-18 text-xl bg-[var(--color-button-primary)] text-white">
        나를 채우는 것들
      </Button> */}
    </div>
  );
}

export default JounalPage;
