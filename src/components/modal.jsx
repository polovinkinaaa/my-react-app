import React, { useState } from 'react';
import '../styles/Modal.css'

const Modal = ({onClose, onAdd}) => {
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');

    return (
        <div className = 'modal-window'>
            <div className = 'menu'>
                <button className="close-button" onClick={onClose}> x </button>
                <h4> Для участия в голосовании можете предложить свою кандидатуру </h4>
                <form>
                    <div> Название: </div>
                    <input className='input' type="text" placeholder="Введите название" onChange={(inf) => setTitle(inf.target.value)} />
                    <div> Текст: </div>
                    <input className='input' type="text" placeholder="Введите текст" onChange={(inf) => setText(inf.target.value)}/>
                </form>
                <button className="create-button2" onClick={() => onAdd({ title, text })}> Добавить </button>
            </div>
        </div>
    )
};

export default Modal;