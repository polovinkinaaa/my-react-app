import React, { useState, useCallback } from 'react';
import styles from '../styles/Card.module.scss'
import Comment from "./comments";
import cn from 'classnames';

const Card = (props) =>{
    {
        const [commentCount, setCommentCount] = useState(0);
        const [showComment, setShowComment] = useState(false);
        const isEven = props.likeId % 2 === 0;

        const commentClick = () => {
            setShowComment(!showComment);
        };

        const handleCommentCountChange = useCallback((count) => {
            setCommentCount(count);
        }, []);

        return (
            <div className={cn(styles.card, isEven ? styles.even : styles.odd, props.liked? styles.liked : undefined)}>
                <h2> Участник {props.title}</h2>
                <h3> {props.text} </h3>
                <div className={styles.result}>
                    <h4>{props.currentLikes + (props.liked? 1 : 0)}</h4>
                    <button className={cn(styles.likeButton, props.liked? styles.liked : undefined)} onClick={props.onLike}> {} </button>
                    <h4>{commentCount}</h4>
                    <div className={styles.message}>💬</div>
                </div>
                <div className={styles.time}> {props.cardTime} </div>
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