import { useSelector } from "react-redux";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const userName = useSelector((state) => state.auth.user?.username);

  return (
    <>
      <TopBar userName={userName} />
      <Dashboard userName={userName} />
    </>
  );
};

export default Home;
