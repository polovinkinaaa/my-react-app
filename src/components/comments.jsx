import React, { useState } from 'react';
import '../styles/Comment.css'

const Comment = ({onAdd, onDelete, comments}) => {

    const [text, setText] = useState('');

    return (
        <div className = 'comment-window'>
            <div className={'comment-title'}> Комментарии: </div>
            {comments && comments.length > 0 ? (
                comments.map((comment, index) => (
                    <div className='message-send' key={index}>
                        {comment.author}: {comment.text}
                        <button className="delete-button" onClick={() => onDelete(index)}>🗑️</button>
                    </div>
                ))
            ) : (
                <div>Комментариев пока нет.</div>
            )}
            <div className = 'enter'>
                <form>
                    <input type="text" placeholder="Оставите комментарий" value={text} onChange={(inf) => setText(inf.target.value)} />
                </form>
                <button className="create-button" onClick={() => {onAdd({text}); setText('');}}> Добавить </button>
            </div>
        </div>
    )
};

export default Comment;