import React, { useState, useEffect} from 'react';
import styles from '../styles/Comment.module.scss'
import cn from "classnames";
import {useDispatch, useSelector} from "react-redux";
import {
    fetchComments,
    addComment,
    deleteComment,
    pressLikeComment,
    sortComments,
    changeSort,
} from "../store/actions/commentActions";


const Comment = ({articleId, commentId, onCommentCountChange, show}) => {

    const dispatch = useDispatch();

    const commentState = useSelector(state => state.commentR[commentId]) || {
        comments: [],
        likedComment: [],
        sortBy: 'date',
        editingComment: []
    };
    const { comments, likedComment, sortBy, editingComment } = commentState;
    const [text, setText] = useState('');
    const [numberInputOpen, setNumberInputOpen] = useState(null); // номер сообщения которое редачат

    useEffect(() => {
        dispatch(fetchComments({articleId, commentId}));
        onCommentCountChange(comments.length);
    }, [onCommentCountChange])

    useEffect(() => {
        dispatch(sortComments(commentId));
    }, [sortBy, likedComment.filter(Boolean).length])


    const onAddComment = () => {
        dispatch(addComment({commentId, text}));
        onCommentCountChange(comments.length);
        setText('');
    };

    const onDeleteComment = (index) => {
        dispatch(deleteComment({commentId, index}));
        onCommentCountChange(comments.length);
    };

    const changeComment = (index) => {
        dispatch(pressLikeComment({commentId, index}));
    };


    const onchangeSort = () => {
        if (sortBy === 'date') {
            dispatch(changeSort({commentId, sortBy: 'likes'}));
        } else {
            dispatch(changeSort({commentId, sortBy: 'date'}));
        }
    }

    const saveComment = (e, index) => {
        const newText = e.target.value.trim();
        if (comments[index].text != newText) {
            /*const newComments = [...comments]
            newComments[index].text = newText;
            newComments[index].createdTime = new Date().toISOString();
            setComments(newComments);
            const newState = [...isEditingComment]
            newState[index] = true;
            setIsEditingComment(newState);*/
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
                    <button onClick={onchangeSort}> Сортировка: {sortBy === 'date' ? 'по дате ↓' : 'по лайкам ↑'} </button>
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
                                    {(editingComment[index]) ? ("ред. ") : null}
                                    {new Date(comment.createdTime).toLocaleString()}
                                    <button className={cn(styles.likeButton, likedComment[index]? styles.liked : undefined)} onClick={() => changeComment(index)}> {} </button>
                                    <h4>{likedComment[index] ? 1 : 0}</h4>
                                    <button onClick={() => onDeleteComment(index)}>🗑️</button>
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
                            <button onClick={onAddComment}>Добавить</button>
                        </div>
                    ) : null
                }
            </div>
        </div>
    )
};

export default Comment;