const inputReducer = (state, action) => {
    switch (action.type) {
        case 'SET_TITLE':
            return { ...state, title: action.payload };
        case 'SET_TEXT':
            return { ...state, text: action.payload };
        case 'RESET':
            return { title: '', text: '' };
        default:
            return state;
    }
};

export default inputReducer;