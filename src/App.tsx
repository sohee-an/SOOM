import Layout from "./components/layout";
import Home from "./pages/Home/HomePage";
import { Route, Routes } from "react-router-dom";
import JounalPage from "./pages/journal/JournalMainPage";
import JounalEmotions from "./pages/JournalEmotions/JournalEmotionPage";
import JounalEmotionsWrite from "./pages/JournalEmotions/JournalEmotionWrite";
import MyPage from "./pages/my/MyPage";
import MissionsPage from "./pages/mission/MissionsPage";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/missions" element={<MissionsPage />} />
        <Route path="/journal" element={<JounalPage />} />
        <Route path="/journal/emotions" element={<JounalEmotions />} />
        <Route
          path="/journal/emotions/write"
          element={<JounalEmotionsWrite />}
        />
        <Route path="/me" element={<MyPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
