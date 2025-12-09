import { createReducer } from '@reduxjs/toolkit';
import { pressLike, setSortBy, sortCards, fetchCards, addCard, updateCardText, updateCardTitle} from '../actions/cardsActions';
import { initialState } from '../model/cardModel.js'

const cardsReducer = createReducer(initialState, (builder) => {
    builder
        .addCase(fetchCards.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        })
        .addCase(fetchCards.fulfilled, (state, action) => {
            state.isLoading = false;
            state.data = action.payload;
            state.likedStates = new Array(action.payload.length).fill(false);
            state.editingState =  new Array(action.payload.length).fill(false);
        })
        .addCase(fetchCards.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        })
        .addCase(pressLike, (state, action) => {
            const index = action.payload;
            state.likedStates[index] = !state.likedStates[index];
        })
        .addCase(setSortBy, (state, action) => {
            state.sortBy = action.payload;
        })
        .addCase(sortCards, (state, action) => {
            const {data, likedStates, editingState, sortBy} = state;
            let index = data.map((_, i) => i)
            if (sortBy === 'date') {
                index.sort((a, b) => new Date(data[a].cardTime) - new Date(data[b].cardTime));
            } else {
                index.sort((a, b) => ((likedStates[b] ? 1 : 0) + data[b].currentLikes) - ((likedStates[a] ? 1 : 0) + data[a].currentLikes));
            }
            state.likedStates = index.map(i => likedStates[i]);
            state.data = index.map(i => data[i]);
            state.editingState = index.map(i => editingState[i]);
        })
        .addCase(addCard, (state, action) => {
            let newArticleId = 1;
            while (state.data.findIndex(a => a.articleId === newArticleId) !== -1) {
                newArticleId++;
            }
            const newCard = action.payload;
            const cardToAdd = {articleId: newArticleId, ...newCard, currentLikes: 0, commentsCount:0, cardTime: new Date().toISOString()};
            state.data.push(cardToAdd);
            state.likedStates.push(false);
            state.editingState.push(false);
        })
        .addCase(updateCardText, (state, action) => {
            const {index, text} = action.payload;
            state.data[index].text = text;
            state.data[index].cardTime = new Date().toISOString();
            state.editingState[index] = true;
        })
        .addCase(updateCardTitle, (state, action) => {
            const {index, title} = action.payload;
            state.data[index].title = title;
            state.data[index].cardTime = new Date().toISOString();
            state.editingState[index] = true;
        })
});

export default cardsReducer;