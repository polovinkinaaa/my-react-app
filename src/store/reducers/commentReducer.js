import { createReducer } from '@reduxjs/toolkit';
import {fetchComments, addComment, deleteComment} from "../actions/commentActions";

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
});

export default commentsReducer;