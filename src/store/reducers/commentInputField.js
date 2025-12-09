const inputReducer = (state, action) => {
    switch (action.type) {
        case 'SET_TEXT':
            return {...state, text: action.payload};
        case 'START_EDIT_COMMENT':
            return {...state, numberInputOpen: action.payload, editingText: action.currentText};
        case 'SET_EDITING_TEXT':
            return {...state, editingText: action.payload};
        case 'SAVE_EDIT_COMMENT':
            return {...state, numberInputOpen: null};
        case 'RESET_TEXT':
            return {...state, text: ''};
        default:
            return state;
    }
};

export default inputReducer;