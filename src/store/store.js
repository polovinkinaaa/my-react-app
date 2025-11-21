import { configureStore } from '@reduxjs/toolkit';
import cardsReducer from './reducers/cardReducer';
import commentsReducer from './reducers/commentReducer';

export const store = configureStore({
    reducer: {
        cards: cardsReducer,
        commentR: commentsReducer,
    },
});