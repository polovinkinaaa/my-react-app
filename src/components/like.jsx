import React, { useState, useEffect } from 'react';
import styles from '../styles/Like.module.scss'
import Comment from "./comments";
import {getComments} from "../assets/helpers/get-comments-by-article";
import cn from 'classnames';

const Like = (props) =>{
    {
        const [liked, setLiked] = useState(false);
        const [dataComment, setDataComment] = useState([])
        const isEven = props.likeId % 2 === 0;
        const pressLike = () => {
            setLiked(!liked);
        };

        const [showComment, setShowComment] = useState(false);

        const commentClick = () => {
            setShowComment(!showComment);
        };

        useEffect(() => {
            getComments(props.articleId).then(fetchedData => {
                const commentsWithTime = fetchedData.map(comment => ({
                    ...comment,
                    createdTime: new Date().toLocaleString()
                }));
                setDataComment(commentsWithTime);
            })
        }, [])



        const addComment = (newComment) => {
            const articleId = props.articleId;
            const author = "You"
            const createdTime = new Date().toLocaleString();
            const commentToAdd = {author, articleId, ...newComment, createdTime};
            setDataComment([...dataComment, commentToAdd]);
        };

        const deleteCommment = (index) => {
            const newComments = [...dataComment];
            newComments.splice(index, 1);
            setDataComment(newComments);
        };

        let CardComment;
        let CommentName;
        if (showComment) {
            CardComment = <Comment onAdd={addComment} onDelete={deleteCommment} comments={dataComment} />;
            CommentName = 'Закрыть'
        } else {
            CardComment = null;
            CommentName = 'Открыть комментарии'
        }


        return (
            <div className={cn(styles.card, isEven ? styles.even : styles.odd, liked? styles.liked : undefined)}>
                <h2> Участник {props.title}</h2>
                <h3> {props.text} </h3>
                <div className={styles.result}>
                    <h4>{props.currentLikes + (liked? 1 : 0)}</h4>
                    <button className={cn(styles.likeButton, liked? styles.liked : undefined)} onClick={pressLike}> {} </button>
                    <h4>{dataComment.length}</h4>
                    <div className={styles.message}>💬</div>
                </div>
                <button className={styles.commentButton} onClick={commentClick}>
                    {CommentName}
                </button>
                {CardComment}
            </div>
        );
    }
}

export default Like;