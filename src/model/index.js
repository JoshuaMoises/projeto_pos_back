import sequelize from "../config/database.js";
import Mercado from "./mercado/mercado.js";

sequelize.sync ({
    force: false,
    alter: true
}).then (() => {
    console.log("Todas as tabelas foram sincronizadas com sucesso.");
})
export default {
    Mercado
}