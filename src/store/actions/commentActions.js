import { createAction } from '@reduxjs/toolkit';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { getComments } from '../../assets/helpers/get-comments-by-article.js';

export const fetchComments = createAsyncThunk('commentR/fetchComments', async ({articleId, commentId}) => {
    const fetchedComment = await getComments(articleId);
    const commentsWithTime = fetchedComment.map(comments => ({
        ...comments,
        createdTime: new Date().toISOString(),
    }));
    return {commentId, commentsWithTime};
});

export const addComment = createAction('commentR/addComment', ({commentId, text}) => ({
    payload: {commentId, text},
}));

export const deleteComment = createAction('commentR/deleteComment', ({commentId, index}) => ({
    payload: {commentId, index},
}));


export const pressLikeComment = createAction('commentR/pressLikeComment', ({commentId, index}) => ({
    payload: {commentId, index},
}));

export const sortComments = createAction('commentR/sortComments', (commentId) => ({
    payload: commentId,
}));

export const changeSort = createAction('commentR/changeSort', ({commentId, sortBy}) => ({
    payload: {commentId, sortBy},
}));

export const updateComment = createAction('commentR/updateComment', ({commentId, index, newComment}) => ({
    payload: {commentId, index, newComment},
}));