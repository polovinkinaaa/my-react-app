import { createAction } from '@reduxjs/toolkit';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { getComments } from '../../assets/helpers/get-comments-by-article.js';

export const fetchComments = createAsyncThunk('comments/fetchComments', async ({articleId, commentId}) => {
    const fetchedComment = await getComments(articleId);
    const commentsWithTime = fetchedComment.map(comments => ({
        ...comments,
        createdTime: new Date().toISOString(),
    }));
    return {commentId, commentsWithTime};
});
