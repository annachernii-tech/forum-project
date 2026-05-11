import { DataTypes, Model } from 'sequelize';
import sequelize from '../lib/db';

class Post extends Model {
    declare id: number;
    declare title: string;
    declare content: string;
    declare locked: boolean;
    declare userId: number;
}

Post.init(
    {
       title: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        content: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
        locked: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },
    },
    {
        sequelize,
        modelName: 'post',
    }
)

export default Post;