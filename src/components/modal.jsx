import React, { useState } from 'react';
import '../styles/Modal.css'

const Modal = ({onClose, onAdd}) => {
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');

    return (
        <div className = 'modal-window'>
            <button className="close-button" onClick={onClose}> x </button>
            <div> Modal </div>
            <form>
                <label>Для участия в голосовании можете предложить свою кандидатуру </label>
                <input type="text" placeholder="Введите название" onChange={(inf) => setTitle(inf.target.value)} />
                <input type="text" placeholder="Введите текст" onChange={(inf) => setText(inf.target.value)}/>
            </form>
            <button className="create-button" onClick={() => onAdd({ title, text })}> Добавить </button>
        </div>
    )
};

export default Modal;