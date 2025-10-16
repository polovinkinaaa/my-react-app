import React, { useState } from 'react';

const Comment = ({onAdd, onDelete, comments}) => {

    const [text, setText] = useState('');

    return (
        <div className = 'comment-window'>
            <div> Комментарии: </div>
            {comments && comments.length > 0 ? (
                comments.map((comment, index) => (
                    <div key={index}>
                        {comment.author}: {comment.text}
                        <button className="delete-button" onClick={() => onDelete(index)}>🗑️</button>
                    </div>
                ))
            ) : (
                <div>Комментариев пока нет.</div>
            )}
            <form>
                <input type="text" placeholder="Оставите комментарий" value={text} onChange={(inf) => setText(inf.target.value)} />
            </form>
            <button className="create-button" onClick={() => {onAdd({text}); setText('');}}> Добавить </button>
        </div>
    )
};

export default Comment;