import { DataTypes, Model } from 'sequelize';
import sequelize from '../lib/db';

class User extends Model {
    declare id: number;
    declare username: string;
    declare email: string;
    declare password: string;  
}

User.init(
    {
       username: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    },
    {
        sequelize,
        modelName: 'user',
    }
)

export default User;