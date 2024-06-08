import React from "react";
import "./Home.scss";
import Menu from "../Components/Menu/Menu";

const Home = () => {
  return (
    <div className="home--page">
      <h1>Monior de Atividades diárias</h1>
      <p>
        acompanhe aqui os principaius robos sua hora de execução ae algumas
        informações adicionais{" "}
      </p>
      <Menu />
    </div>
  );
};

export default Home;
