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
            props.onTextChange(e.target.value.trim());
            setIsEditing(false);
        };

        const saveTitle = (e) => {
            props.onTitleChange(e.target.value.trim());
            setIsEditingTitle(false);
        };


        return (
            <div className={cn(styles.card, isEven ? styles.even : styles.odd, props.liked? styles.liked : undefined)}>
                {isEditingTitle ? (
                    <form>
                        <input
                            type="text"
                            defaultValue={props.title}
                            onBlur={(e) => saveTitle(e)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    saveTitle(e);
                                }
                            }}
                            autoFocus
                            onFocus={(e) => {
                                const input = e.target;
                                input.setSelectionRange(input.value.length, input.value.length);
                            }}
                        />
                    </form>
                ) : (
                    <h2>
                        Участник {props.title}
                        <button className={styles.edit} onClick={startEditTitle}> ✏️</button>
                    </h2>
                )}
                {isEditing ? (
                    <form>
                        <input
                            type="text"
                            defaultValue={props.text}
                            onBlur={(e) => saveText(e)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    saveText(e);
                                }
                            }}
                            autoFocus
                            onFocus={(e) => {
                                const input = e.target;
                                input.setSelectionRange(input.value.length, input.value.length);
                            }}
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