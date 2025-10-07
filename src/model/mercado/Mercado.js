import {DataTypes} from "@sequelize/core";
import sequelize from "../../config/database.js";

const Mercado = sequelize.define('mercado',{
  lote:{
    type: DataTypes.STRING,
    allowNull: false
  },  
    localizacao:{
    type: DataTypes.STRING,
    allowNull: false
  },
    caixa:{
    type: DataTypes.STRING,
    allowNull: false
  }  
})
const Produto = sequelize.define('produto',{
  nome:{
    type: DataTypes.STRING,
    allowNull: false
  },  
    preco:{
    type: DataTypes.STRING,
    allowNull: false
  },
    descricao:{
    type: DataTypes.STRING,
    allowNull: false
  }  
})
export default {
    Mercado,
    Produto
}