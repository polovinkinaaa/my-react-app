const inputReducer = (state, action) => {
    switch (action.type) {
        case 'START_EDIT_TITLE':
            return { ...state, isEditingTitle: true, editingTitle: action.payload };
        case 'START_EDIT_TEXT':
            return { ...state, isEditingText: true, editingText: action.payload };
        case 'SET_EDITING_TITLE':
            return { ...state, editingTitle: action.payload };
        case 'SET_EDITING_TEXT':
            return { ...state, editingText: action.payload };
        case 'SAVE_TITLE':
            return { ...state, isEditingTitle: false };
        case 'SAVE_TEXT':
            return { ...state, isEditingText: false };
        default:
            return state;
    }
};

export default inputReducer;