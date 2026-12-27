import { useParams } from "react-router-dom";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Post/Post.css';

export function PostView() {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const navigate = useNavigate();
    const onEdit = () => navigate(`/posts/${id}/edit`);

    const onDelete = () => {
        fetch(`http://localhost:7070/posts/${id}`, {
            method: 'DELETE',        
        })
        .then(response => {
            if(!response.ok) {
                throw new Error('Ошибка удаления поста');
            }

            navigate('/');
        })
        .catch(error => {
            console.error(error);
        });
    };

    useEffect(() => {
        fetch(`http://localhost:7070/posts/${id}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Ошибка загрузки постов');
            }
            return response.json();
        })
        .then(data => setPost(data.post))
        .catch(error => {
          console.error(error);
        });
    }, [id]);

    if (!post) {
        return <div>Загрузка...</div>;
    }

    const minutesAgo = Math.floor((Date.now() - post.created) / 60000);

    const timeAgo = minutesAgo < 1
        ? 'только что'
        : minutesAgo < 60
            ? `${minutesAgo} мин. назад`
            : minutesAgo < 1440
                ? `${Math.floor(minutesAgo / 60)} ч. назад`
                : `${Math.floor(minutesAgo / 1440)} дн. назад`;

    return (
        <div className="post-container">
            <article className="post">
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

                <div className="post__controls">
                    <button className="post__edit" onClick={onEdit}>Изменить</button>
                    <button className="post__delete" onClick={onDelete}>Удалить</button>
                </div>

                <div className="post__comment">
                    <div className="post__avatar">И</div>
                    <input
                        type="text"
                        placeholder="Напишите комментарий..."
                    />
                </div>
            </article>
        </div>
    )
}