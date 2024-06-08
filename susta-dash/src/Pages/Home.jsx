import React from "react";
import "./Home.scss";
import Menu from "../Components/Menu/Menu";

const Home = () => {
  return (
    <div className="home--page">
      <h1>Painel de atividades diárias</h1>
      <p>
        acompanhe aqui os principais robôs que monitoramos diariamente sua hora de execução
      </p>
      <Menu />
    </div>
  );
};

export default Home;
