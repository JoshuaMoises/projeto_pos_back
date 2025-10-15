import {DataTypes} from "@sequelize/core";
import sequelize from "../../config/database.js";

const Setor = sequelize.define ('setor', {
    lote: {
        type: DataTypes.STRING,
        allowNull: false
    }
})
export default Setor