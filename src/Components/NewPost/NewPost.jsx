import { Link } from 'react-router-dom';
import { PostForm } from '../PostForm/PostForm';
import './NewPost.css';
import { useNavigate } from 'react-router-dom';

export function NewPost() {
    const navigate = useNavigate();
    const onCreate = (content) => {
        const body = {
            id: 0,
            content,
        };

        fetch('http://localhost:7070/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        })
        .then(response => {
            if(!response.ok) {
                throw new Error('Ошибка создания поста');
            }

            navigate('/');
        })
        .catch(error => {
           console.error(error);
        });
    }

    return (
        <div className="post-container new-post">
            <div className="new-post__header">
                <h2>Создать публикацию</h2>
                <Link to="/" className="new-post__close">×</Link>
            </div>

            <PostForm onSubmit={onCreate} />
        </div>
    );
}