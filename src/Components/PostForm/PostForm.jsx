import './PostForm.css';
import { useState } from 'react';
/* import { useNavigate } from 'react-router-dom'; */

export function PostForm({ initialContent = '', onSubmit }) {
    const [content, setContent] = useState(initialContent);
    const onContentChange = ({target}) => setContent(target.value);

    const handleSubmit = (event) => {
        event.preventDefault();
        onSubmit(content);
    }

    return (
        <form className="post-form" onSubmit={handleSubmit}>
            <div className="post-form__user">
                <div className="post-form__avatar">И</div>
                <span>Иван Иванов</span>
            </div>

            <textarea className="post-form__input" placeholder="О чём вы думаете?" required value={content} onChange={onContentChange}/>

            <div className="post-form__footer">
                <button type="submit" className="post-form__submit">
                    Опубликовать
                </button>
            </div>
        </form>
    );
}