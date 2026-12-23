import React from "react";
import Home from "./pages/Home";
import "./App.css";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import PortfolioChat from "./components/Chat/Chat";

const App = () => {
  useEffect(() => {
    AOS.init({
      // duration: 10000,
      // once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <div>
      <Home />
      <PortfolioChat />
    </div>
  );
};

export default App;
