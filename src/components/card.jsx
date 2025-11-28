import React, { useState, useCallback } from 'react';
import styles from '../styles/Card.module.scss'
import cn from 'classnames';
import Comment from "./comments.jsx"
import {updateCardText, updateCardTitle} from "../store/actions/cardsActions";
import {useDispatch, useSelector} from "react-redux";
import { useNavigate } from 'react-router-dom';

const Card = (props) =>{
    {
        const dispatch = useDispatch();
        const navigate = useNavigate();
        const {editingState, likedStates} = useSelector(state => state.cards);
        const [showComment, setShowComment] = useState(false);
        const isEven = props.likeId % 2 === 0;
        const [isEditingText, setisEditingText] = useState(false);
        const [isEditingTitle, setIsEditingTitle] = useState(false);
        const {comments} = useSelector(state => state.commentR[props.likeId]) || {
            comments: []
        };
        const commentCount = comments ? comments.length : 0;


        const commentClick = () => {
            setShowComment(!showComment);
        };

        const startEdit = () => {
            setisEditingText(true);
        };

        const startEditTitle = () => {
            setIsEditingTitle(true);
        };

        const cutText = (text) => {
            if (text.length > 100) {
                return text.substring(0, 100) + '...';
            } else {
                return text;
            }
        };

        const saveText = (e) => {
            if (e.target.value.trim() !== props.text) {
                dispatch(updateCardText({index: props.likeId, text: e.target.value.trim()}));
            }
            setisEditingText(false);
        };

        const saveTitle = (e) => {
            if (e.target.value.trim() !== props.title) {
                dispatch(updateCardTitle({index: props.likeId, title: e.target.value.trim()}));
            }
            setIsEditingTitle(false);
        };

        const openCardPage = () => {
            navigate('/articles/' + props.articleId);
        };

        return (
            <div className={cn(styles.card, isEven ? styles.even : styles.odd, likedStates[props.likeId] ? styles.liked : undefined)}>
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
                {isEditingText ? (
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
                        {props.isOnCardPage ? (
                            <> {props.text} </>
                        ) : (
                            cutText(props.text)
                        )}
                        <button className={styles.edit} onClick={startEdit}> ✏️</button>
                    </h3>
                )}
                <div className={styles.result}>
                    <div className={styles.string}>
                        <h4>{props.currentLikes + (likedStates[props.likeId]? 1 : 0)}</h4>
                        <button className={cn(styles.likeButton, likedStates[props.likeId]? styles.liked : undefined)} onClick={props.onLike}> {} </button>
                    </div>
                    <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                    <div className={styles.string}>
                        <h4>{commentCount}</h4>
                        <div className={styles.message}>💬</div>
                    </div>
                </div>
                <div className={styles.time}> {(editingState[props.likeId]) ? ("ред. ") : null} {new Date(props.cardTime).toLocaleString()} </div>
                {props.isOnCardPage ? (
                    <button className={styles.commentButton} onClick={commentClick}>
                        {showComment ? 'Закрыть' : 'Открыть комментарии'}
                    </button>
                ) : (
                    <button className={styles.commentButton} onClick={openCardPage}>
                        Открыть карточку
                    </button>
                )}
                <Comment
                    articleId={props.articleId}
                    commentId={props.likeId}
                    show={props.isOnCardPage ? showComment : false}
                />
            </div>
        );
    }
}

export default Card;