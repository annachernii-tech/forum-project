import { DataTypes, Model } from 'sequelize';
import sequelize from '../lib/db';

class Comment extends Model {
    declare id: number;
    declare text: string;
    declare userId: number;
    declare postId: number;
}

Comment.init(
    {
      text: {
            type: DataTypes.TEXT,
            allowNull: false,
        },
    },
    {
        sequelize,
        modelName: 'comment',
    }
)

export default Comment;