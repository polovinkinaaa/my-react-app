import React, { useState } from 'react';
import '../styles/Comment.module.scss'
import styles from '../styles/Comment.module.scss'

const Comment = ({onAdd, onDelete, comments}) => {

    const [text, setText] = useState('');

    return (
        <div className = {styles.commentWindow}>
            <div className={styles.commentTitle}> Комментарии: </div>
            {comments && comments.length > 0 ? (
                comments.map((comment, index) => (
                    <div className={styles.messageSend} key={index}>
                        {comment.author}: {comment.text}
                        <div className={styles.another}>
                            {comment.createdTime}
                        <button onClick={() => onDelete(index)}>🗑️</button>
                        </div>
                    </div>
                ))
            ) : (
                <div>Комментариев пока нет.</div>
            )}
            <div className={styles.enter}>
                <form>
                    <input type="text" placeholder="Оставьте комментарий" value={text} onChange={(inf) => setText(inf.target.value)} />
                </form>
                <button onClick={() => {onAdd({text}); setText(''); }}> Добавить </button>
            </div>
        </div>
    )
};

export default Comment;