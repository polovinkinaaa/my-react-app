import { createReducer } from '@reduxjs/toolkit';
import {
    fetchComments,
    addComment,
    deleteComment,
    pressLikeComment,
    sortComments,
    changeSort, updateComment
} from "../actions/commentActions";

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
        })
        .addCase(pressLikeComment, (state, action) => {
            const {commentId, index} = action.payload;
            state[commentId].likedComment[index] = !state[commentId].likedComment[index];
        })
        .addCase(sortComments, (state, action) => {
            const commentId = action.payload;
            if (!state[commentId]) {
                state[commentId] = {
                    comments: [],
                    likedComment: [],
                    sortBy: 'date',
                    editingComment: [],
                };
            }
            const {comments, likedComment, sortBy, editingComment} = state[commentId];
            let index = comments.map((_, i) => i)
            if (sortBy === 'date') {
                index.sort((a, b) => new Date(comments[a].createdTime) - new Date(comments[b].createdTime));
            } else {
                index.sort((a, b) => ((likedComment[b] ? 1 : 0)) - (likedComment[a] ? 1 : 0));
            }
            console.log(state[commentId])
            state[commentId].likedComment = index.map(i => likedComment[i]);
            state[commentId].comments = index.map(i => comments[i]);
            state[commentId].editingComment = index.map(i => editingComment[i]);
        })
        .addCase(changeSort, (state, action) => {
            const {commentId, sortBy} = action.payload;
            state[commentId].sortBy = sortBy
        })
        .addCase(updateComment, (state, action) => {
            const {commentId, index, newComment} = action.payload;
            state[commentId].comments[index].text = newComment;
            state[commentId].comments[index].createdTime = new Date().toISOString();
            state[commentId].editingComment = true;
        })
});

export default commentsReducer;