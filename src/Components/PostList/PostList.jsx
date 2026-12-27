import { Post } from '../Post/Post';
import { Link } from 'react-router-dom';
import './PostList.css';
import { useState, useEffect } from 'react';

export function PostList() {
    const [postsList, setPosts] = useState([]);

    useEffect(() => {
        fetch('http://localhost:7070/posts')
        .then(response => {
            if (!response.ok) {
                throw new Error('Ошибка загрузки постов');
            }
           return response.json();
        })
        .then(data => setPosts(data))
        .catch(error => {
            console.error(error);
        });
    }, []);

    return (
        <div className="post-container">
            <header className="post-list__header">
                <Link to="/posts/new" className="post-list__create">
                    Создать пост
                </Link>
            </header>

            <div className="post-list__items">
                {postsList.map(post => (<Post key={post.id} post={post} />))}
            </div>
        </div>
    )
}