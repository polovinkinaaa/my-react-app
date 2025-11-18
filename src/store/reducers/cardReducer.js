import { createReducer } from '@reduxjs/toolkit';

const initialState = {
    data: [],
    likedStates: [],
    sortBy: 'date',
    isLoading: false,
    error: null,
};

const cardsReducer = createReducer(initialState, (builder) => {
});

export default cardsReducer;