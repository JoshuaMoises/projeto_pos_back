import sequelize from "../config/database.js";
import Mercado from "./mercado/Mercado.js";
import Setor from "./setores/setor.js";

Mercado.hasMany (Setor, {
  foreignKey: {
    lote: "mercadoId",
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
  }
})

sequelize.sync({
  force: false,
  alter: true,
}).then(() => {
  console.log("Todas as tabelas foram sincronizadas com sucesso.");
});

export default Mercado;
