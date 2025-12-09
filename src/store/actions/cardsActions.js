import { createAction } from '@reduxjs/toolkit';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { getArticles } from '../../assets/helpers/get-articles';

export const fetchCards = createAsyncThunk('cards/fetchCards', async () => {
    try {
        const a = Math.random()
        console.log(a);
        if (a < 0.05) {
            const errorMessage = 'Simulated error';
            throw new Error(errorMessage);
        }
        const fetchedData = await getArticles();
        const cardWithTime = fetchedData.map(article => ({
            ...article,
            cardTime: new Date().toISOString(),
        }));
        return cardWithTime;
    } catch (error) {
        console.error(`[${new Date().toISOString()}] ${error}`);
    }
});

export const addCard = createAction('cards/addCard', (newCard) => ({
    payload: newCard,
}));

export const pressLike = createAction('cards/pressLike', (index) => ({
    payload: index,
}));

export const setSortBy = createAction('cards/setSortBy', (sortBy) => ({
    payload: sortBy,
}));

export const sortCards = createAction('cards/sortCards');

export const updateCardText = createAction('cards/updateCardText', ({ index, text }) => ({
    payload: { index, text },
}));

export const updateCardTitle = createAction('cards/updateCardTitle', ({ index, title }) => ({
    payload: { index, title },
}));
