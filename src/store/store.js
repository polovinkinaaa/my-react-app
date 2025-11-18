import { configureStore } from '@reduxjs/toolkit';
import cardsReducer from './reducers/cardReducer';

export const store = configureStore({
    reducer: {
        cards: cardsReducer,
    },
});