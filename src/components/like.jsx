import React, { useState, useEffect } from 'react';
import '../styles/Like.css'
import Comment from "./comments";
import {getComments} from "../assets/helpers/get-comments-by-article";

const Like = (props) =>{
    {
        const [liked, setLiked] = useState(false);
        const [dataComment, setDataComment] = useState([])
        const MapId = `like-${props.likeId}`;
        const isEven = props.likeId % 2 === 0;
        const pressLike = () => {
            setLiked(!liked);
        };

        const [showComment, setShowComment] = useState(false);

        const commentClick = () => {
            setShowComment(!showComment);
        };

        useEffect(() => {
            getComments(props.articleId).then(fetchedData => setDataComment(fetchedData))
        }, [])


        const addComment = (newComment) => {
            const articleId = props.articleId;
            const author = "You"
            const commentToAdd = {author, articleId, ...newComment};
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
            <div>
                <div className={`${MapId} ${isEven ? 'even' : 'odd'} card`}>
                    <h2> Участник {props.title}</h2>
                    <h3> {props.text} </h3>
                    <div className='result'>
                        <h4>{props.currentLikes + (liked? 1 : 0)}</h4>
                        <button className={`like-button ${liked ? 'liked' : ''}`}  onClick={() => pressLike(props.id)}> {} </button>
                        <h4>{dataComment.length} 💬</h4>
                    </div>
                </div>
                <button className= "comment-button" onClick={commentClick}>
                    {CommentName}
                </button>
                {CardComment}
            </div>
        );
    }
}

export default Like;