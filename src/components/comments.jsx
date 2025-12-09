import React, {useReducer, useEffect} from 'react';
import styles from '../styles/Comment.module.scss'
import cn from "classnames";
import {useDispatch, useSelector} from "react-redux";
import inputReducer from "../store/reducers/commentInputField"
import {
    fetchComments,
    addComment,
    deleteComment,
    pressLikeComment,
    sortComments,
    changeSort,
    updateComment
} from "../store/actions/commentActions";

const Comment = ({articleId, commentId, show}) => {

    const dispatch = useDispatch();

    const commentState = useSelector(state => state.commentR[commentId]) || {
        comments: [],
        likedComment: [],
        sortBy: 'date',
        editingComment: []
    };

    const { comments, likedComment, sortBy, editingComment } = commentState;

    const [inputState, dispatchInput] = useReducer(inputReducer, {
        text: '',
        numberInputOpen: null, // номер сообщения которое редачат
        editingText: ''
    });


    useEffect(() => {
        if (comments.length === 0) {
            dispatch(fetchComments({ articleId, commentId }));
        }
    }, []);


    useEffect(() => {
        dispatch(sortComments(commentId));
    }, [sortBy, likedComment.filter(Boolean).length, comments.map(comments => new Date(comments.createdTime)).reduce((a, b) => a + b, 0)])


    const onAddComment = () => {
        dispatch(addComment({commentId, text: inputState.text}));
        dispatchInput({type: 'RESET_TEXT'});
    };

    const onDeleteComment = (index) => {
        dispatch(deleteComment({commentId, index}));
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
        if (comments[index].text !== newText) {
            dispatch(updateComment({commentId, index, newComment:newText}));
        }
        dispatchInput({type: 'SAVE_EDIT_COMMENT'});
    };


    const startEditComment = (index) => {
        dispatchInput({type: 'START_EDIT_COMMENT', payload: index, currentText: comments[index].text});
    };

    return (
        <div style={{ display: show ? 'block' : 'none' }}>
            <div className = {styles.commentWindow}>
                <div className={styles.commentTitle}> Комментарии:
                    <button onClick={onchangeSort}> Сортировка: {sortBy === 'date' ? 'по дате ↓' : 'по лайкам ↑'} </button>
                </div>
                {comments && comments.length > 0 ? (
                    comments.map((comment, index) => (
                        (inputState.numberInputOpen == index) ? (
                            <form>
                                <input
                                    type="text"
                                    value={inputState.editingText}
                                    onChange={(e) => dispatchInput({type: 'SET_EDITING_TEXT', payload: e.target.value})}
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
                {inputState.numberInputOpen == null ?
                    (
                        <div className={styles.enter}>
                            <form>
                                <input
                                    type="text"
                                    value={inputState.text}
                                    onChange={(e) => dispatchInput({type: 'SET_TEXT', payload: e.target.value})}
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