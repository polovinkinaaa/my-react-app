import React, { useState, useEffect} from 'react';
import styles from '../styles/Comment.module.scss'
import cn from "classnames";
import {getComments} from "../assets/helpers/get-comments-by-article";

const Comment = ({articleId, onCommentCountChange, show}) => {

    const [likedComment, setLikedComment] = useState([]);
    const [text, setText] = useState('');
    const [comments, setComments] = useState([]);
    const [sortBy, setSortBy] = useState('date');
    const [sumLikedComment, setSumLikedComment] = useState(0);
    const [numberInputOpen, setNumberInputOpen] = useState(null); // номер сообщения которое редачат
    const [isEditingComment, setIsEditingComment] = useState([]); // отметка редачили ли коммент или нет

    useEffect(() => {
        getComments(articleId).then(fetchedData => {
            const commentsWithTime = fetchedData.map(comment => ({
                ...comment,
                createdTime: new Date().toISOString(),
                likeComment: false
            }));
            setComments(commentsWithTime);
            setLikedComment(new Array(commentsWithTime.length).fill(false));
            setIsEditingComment(new Array(commentsWithTime.length).fill(false));
            onCommentCountChange(commentsWithTime.length);
        })
    }, [onCommentCountChange])

    useEffect(() => {
        const { sortedComments, sortedLikes, sortedState } = sortComments(comments, likedComment, isEditingComment);
        setComments(sortedComments);
        setLikedComment(sortedLikes);
        setIsEditingComment(sortedState);
    }, [sortBy, sumLikedComment])


    const addComment = () => {
        const articleId = 55;
        const author = "You"
        const createdTime = new Date().toISOString();
        const commentToAdd = {author, articleId, text, createdTime, likeComment: false};
        setComments([...comments, commentToAdd]);
        setLikedComment([...likedComment, false]);
        setIsEditingComment([...isEditingComment, false])
        onCommentCountChange([...comments, commentToAdd].length);
        setText('');
    };

    const deleteComment = (index) => {
        const newComments = [...comments];
        newComments.splice(index, 1);
        setComments(newComments);
        const updatedLikes = [...likedComment];
        updatedLikes.splice(index, 1);
        setLikedComment(updatedLikes);
        const updatedState = [...isEditingComment];
        updatedState.splice(index, 1);
        setIsEditingComment(updatedState);
        onCommentCountChange(newComments.length);
    };

    const pressLikeComment = (index) => {
        setLikedComment(prev => {
            const newLikes = [...prev];
            newLikes[index] = !(prev[index]);
            setSumLikedComment(prevVal => {
                if (newLikes[index])  {
                    return prevVal + 1
                } else {
                    return prevVal - 1
                }
            })
            return newLikes;
        });
    };


    const changeSort = () => {
        if (sortBy === 'date') {
            setSortBy('likes');
        } else {
            setSortBy('date');
        }
    }

    const sortComments = (prevComments, prevLikedArray, prevState) => {
        if (prevComments) {
            let index = prevComments.map((_, i) => i)
            if (sortBy === 'date') {
                index.sort((a, b) => new Date(prevComments[a].createdTime) - new Date(prevComments[b].createdTime));
            } else {
                index.sort((a, b) => prevLikedArray[b] - prevLikedArray[a]);
            }
            const sortedLikes = index.map(i => prevLikedArray[i]);
            const sortedComments = index.map(i => prevComments[i]);
            const sortedState = index.map(i => prevState[i]);
            return {sortedComments, sortedLikes, sortedState};
        } else {
            return {sortedComments: [], sortedLikes: [], sortedState:[]};
        }
    };

    const saveComment = (e, index) => {
        const newText = e.target.value.trim();
        if (comments[index].text != newText) {
            const newComments = [...comments]
            newComments[index].text = newText;
            newComments[index].createdTime = new Date().toISOString();
            setComments(newComments);
            const newState = [...isEditingComment]
            newState[index] = true;
            setIsEditingComment(newState);

        }
        setNumberInputOpen(null);
    };


    const startEditComment = (index) => {
        setNumberInputOpen(index);
    };



    return (
        <div style={{ display: show ? 'block' : 'none' }}>
            <div className = {styles.commentWindow}>
                <div className={styles.commentTitle}> Комментарии:
                    <button onClick={changeSort}> Сортировка: {sortBy === 'date' ? 'по дате ↓' : 'по лайкам ↑'} </button>
                </div>
                {comments && comments.length > 0 ? (
                    comments.map((comment, index) => (
                        (numberInputOpen == index) ? (
                            <form>
                                <input
                                    type="text"
                                    defaultValue={comments[index].text}
                                    onBlur={(e) => saveComment(e, index)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            saveComment(e, index);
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
                            <div className={styles.messageSend} key={index}>
                                {comment.author}: {comment.text}
                                <div className={styles.another}>
                                    <button className={styles.edit} onClick={() => startEditComment(index)}> ✏️</button>
                                    {(isEditingComment[index]) ? ("ред. ") : null}
                                    {new Date(comment.createdTime).toLocaleString()}
                                    <button className={cn(styles.likeButton, likedComment[index]? styles.liked : undefined)} onClick={() => pressLikeComment(index)}> {} </button>
                                    <h4>{likedComment[index] ? 1 : 0}</h4>
                                    <button onClick={() => deleteComment(index)}>🗑️</button>
                                </div>
                            </div>
                        )
                    ))
                ) : (
                    <div>Комментариев пока нет.</div>
                )}
                {numberInputOpen == null ?
                    (
                        <div className={styles.enter}>
                            <form>
                                <input
                                    type="text"
                                    placeholder="Оставьте комментарий"
                                    value={text}
                                    onChange={(e) => setText(e.target.value)}
                                />
                            </form>
                            <button onClick={addComment}>Добавить</button>
                        </div>
                    ) : null
                }
            </div>
        </div>
    )
};

export default Comment;