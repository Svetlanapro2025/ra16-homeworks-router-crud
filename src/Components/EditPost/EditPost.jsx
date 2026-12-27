import { PostForm } from '../PostForm/PostForm';
import { useNavigate } from 'react-router-dom';
import { useParams } from "react-router-dom";
import { useState, useEffect } from 'react';
import './EditPost.css';

export function EditPost() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const onEdit = (content) => {
        const body = {
            id: Number(id),
            content,
        };

        fetch(`http://localhost:7070/posts/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        })
        .then(response => {
            if(!response.ok) {
                throw new Error('Ошибка изменения поста');
            }

            navigate(`/posts/${id}`);
        })
        .catch(error => {
            console.error(error);
        });
    }

    const onCancel = () => navigate(`/posts/${id}`);

    useEffect(() => {
        fetch(`http://localhost:7070/posts/${id}`)
        .then(response => {
            if(!response.ok) {
                throw new Error('Ошибка загрузки поста');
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

    return (
        <div className="post-container edit-post">
            <button type="button" className="edit-post__close" onClick={onCancel}>×</button>
            <PostForm initialContent={post.content} onSubmit={onEdit} />
        </div>
    );
}