import React, { useState, useCallback } from 'react';
import styles from '../styles/Card.module.scss'
import Comment from "./comments";
import cn from 'classnames';

const Card = (props) =>{
    {
        const [commentCount, setCommentCount] = useState(0);
        const [showComment, setShowComment] = useState(false);
        const isEven = props.likeId % 2 === 0;

        const [isEditing, setIsEditing] = useState(false);
        const [isEditingTitle, setIsEditingTitle] = useState(false);


        const commentClick = () => {
            setShowComment(!showComment);
        };

        const handleCommentCountChange = useCallback((count) => {
            setCommentCount(count);
        }, []);

        const startEdit = () => {
            setIsEditing(true);
        };

        const startEditTitle = () => {
            setIsEditingTitle(true);
        };

        const saveText = (e) => {
            props.onTextChange(e.target[0].value)
            setIsEditing(false);
        };

        const saveTitle = (e) => {
            props.onTitleChange(e.target[0].value)
            setIsEditingTitle(false);
        };


        return (
            <div className={cn(styles.card, isEven ? styles.even : styles.odd, props.liked? styles.liked : undefined)}>
                {isEditingTitle ? (
                    <form onSubmit={saveTitle}>
                        <input
                            type="text"
                            defaultValue={props.title}
                        />
                    </form>
                ) : (
                    <h2>
                        Участник {props.title}
                        <button className={styles.edit} onClick={startEditTitle}> ✏️</button>
                    </h2>
                )}
                {isEditing ? (
                    <form onSubmit={saveText}>
                        <input
                            type="text"
                            defaultValue={props.text}
                        />
                    </form>
                ) : (
                    <h3>
                        {props.text}
                        <button className={styles.edit} onClick={startEdit}> ✏️</button>
                    </h3>
                )}
                <div className={styles.result}>
                    <h4>{props.currentLikes + (props.liked? 1 : 0)}</h4>
                    <button className={cn(styles.likeButton, props.liked? styles.liked : undefined)} onClick={props.onLike}> {} </button>
                    <h4>{commentCount}</h4>
                    <div className={styles.message}>💬</div>
                </div>
                    <div className={styles.time}> {new Date(props.cardTime).toLocaleString()} </div>
                <button className={styles.commentButton} onClick={commentClick}>
                    {showComment ? 'Закрыть' : 'Открыть комментарии'}
                </button>
                <Comment
                    articleId={props.articleId}
                    onCommentCountChange={handleCommentCountChange}
                    show={showComment}
                />
            </div>
        );
    }
}

export default Card;