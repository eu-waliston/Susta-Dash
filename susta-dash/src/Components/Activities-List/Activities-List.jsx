import React from "react";
import "./Activities-List.scss";
import Logo_rb from "./bubl-love-island.gif"

const ActivitiesList = () => {
    return (
        <div className="Activities-List">
            <div className="page--notice">
                <img src={Logo_rb} alt="robo logo" className="logo-rb"/>
                <h2>Próximas <br /> Execuções</h2>
            </div>
            <div className="executions">
                <div className="robot">
                    <h2>nome da vm</h2>
                    <h3>hora da execução</h3>
                </div>
            </div>
        </div>
    )
}

export default ActivitiesList;
