import React, { useState, useEffect } from 'react';
import styles from '../styles/Comment.module.scss'
import cn from "classnames";
import {getComments} from "../assets/helpers/get-comments-by-article";

const Comment = ({articleId, onCommentCountChange, show}) => {

    const [likedComment, setLikedComment] = useState([]);
    const [text, setText] = useState('');
    const [comments, setComments] = useState([]);

    useEffect(() => {
        getComments(articleId).then(fetchedData => {
            const commentsWithTime = fetchedData.map(comment => ({
                ...comment,
                createdTime: new Date().toLocaleString(),
                likeComment: false
            }));
            setComments(commentsWithTime);
            setLikedComment(new Array(commentsWithTime.length).fill(false));
            onCommentCountChange(commentsWithTime.length);
        })
    }, [articleId, onCommentCountChange])



    const addComment = () => {
        const articleId = 55;
        const author = "You"
        const createdTime = new Date().toLocaleString();
        const commentToAdd = {author, articleId, text, createdTime, likeComment: false};
        setComments([...comments, commentToAdd]);
        onCommentCountChange([...comments, commentToAdd].length);
    };


    const deleteCommment = (index) => {
        const newComments = [...comments];
        newComments.splice(index, 1);
        setComments(newComments);
        const updatedLikes = [...likedComment];
        updatedLikes.splice(index, 1);
        setLikedComment(updatedLikes);
        onCommentCountChange(newComments.length);
    };

    const pressLikeComment = (index) => {
        setLikedComment(prev => {
            const newLikes = [...prev];
            newLikes[index] = !(prev[index]);
            return newLikes;
        });
    };

    return (
        <div style={{ display: show ? 'block' : 'none' }}>
            <div className = {styles.commentWindow}>
                <div className={styles.commentTitle}> Комментарии: </div>
                {comments && comments.length > 0 ? (
                    comments.map((comment, index) => (
                        <div className={styles.messageSend} key={index}>
                            {comment.author}: {comment.text}
                            <div className={styles.another}>
                                {comment.createdTime}
                                <button className={cn(styles.likeButton, likedComment? styles.liked : undefined)} onClick={() => pressLikeComment(index)}> {} </button>
                                <h4>{likedComment[index] ? 1 : 0}</h4>
                            <button onClick={() => deleteCommment(index)}>🗑️</button>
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
                    <button onClick={addComment}>Добавить</button>
                </div>
            </div>
        </div>
    )
};

export default Comment;