import './Post.css';
import { useNavigate } from 'react-router-dom';

export function Post({ post }) {
    const navigate = useNavigate();
    const onClick = () => navigate(`/posts/${post.id}`);
    const minutesAgo = Math.floor((Date.now() - post.created) / 60000);
    const timeAgo = minutesAgo < 1
        ? 'только что'
        : minutesAgo < 60
            ? `${minutesAgo} мин. назад`
            : minutesAgo < 1440
                ? `${Math.floor(minutesAgo / 60)} ч. назад`
                : `${Math.floor(minutesAgo / 1440)} дн. назад`;

    return (
        <article className="post" onClick={onClick}>
            <div className="post__header">
                <div className="post__avatar">И</div>

                <div className="post__user">
                    <div className="post__name">Иван Иванов</div>
                    <div className="post__info">{timeAgo}</div>
                </div>

                <button className="post__menu">⌄</button>
            </div>

            <div className="post__content">{post.content}</div>

            <div className="post__actions">
                <button>♡ Нравится</button>
                <button>▢ Комментировать</button>
            </div>

            <div className="post__comment">
                <div className="post__avatar">И</div>
                <input
                    type="text"
                    placeholder="Напишите комментарий..."
                />
            </div>
        </article>
    );
}
