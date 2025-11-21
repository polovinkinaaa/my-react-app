import { createReducer } from '@reduxjs/toolkit';
import {fetchComments, addComment, deleteComment} from "../actions/commentActions";
import comments from "../../components/comments";

const commentsReducer = createReducer({}, (builder) => {
    builder
        .addCase(fetchComments.fulfilled, (state, action) => {
            const { commentId, commentsWithTime: comments } = action.payload;
            if (!state[commentId]) {
                state[commentId] = {
                    comments: [],
                    likedComment: [],
                    sortBy: 'date',
                    editingComment: [],
                };
            }
            state[commentId].comments = comments;
            state[commentId].likedComment = new Array(comments.length).fill(false);
            state[commentId].editingComment = new Array(comments.length).fill(false);
        })
        .addCase(addComment, (state, action) => {
            const {commentId, text} = action.payload;
            if (!state[commentId]) {
                state[commentId] = {
                    comments: [],
                    likedComment: [],
                    sortBy: 'date',
                    editingComment: [],
                };
            }
            state[commentId].comments.push({author: "You", articleId: 55, text, createdTime: new Date().toISOString()});
            state[commentId].likedComment.push(false);
            state[commentId].editingComment.push(false);
        })
        .addCase(deleteComment, (state, action) => {
            const {commentId, index} = action.payload;
            state[commentId].comments.splice(index, 1);
            state[commentId].likedComment.splice(index, 1);
            state[commentId].editingComment.splice(index, 1);
            /*
            onCommentCountChange(newComments.length);*/
        })
});

export default commentsReducer;