import React, { useReducer } from 'react';
import styles from '../styles/Modal.module.scss'
import inputReducer from "../store/reducers/modalInputField"

const Modal = ({onClose, onAdd}) => {

    const [inputState, dispatchInput] = useReducer(inputReducer, {
        title: '',
        text: ''
    });

    return (
        <div className ={styles.modalWindow}>
            <div className ={styles.menu}>
                <button className={styles.closeButton} onClick={onClose}> x </button>
                <h4> Для участия в голосовании можете предложить свою кандидатуру </h4>
                <form>
                    <div> Название: </div>
                    <input className={styles.input} type="text" placeholder="Введите название" onChange={(e) => dispatchInput({type: 'SET_TITLE', payload: e.target.value})} />
                    <div> Текст: </div>
                    <input className={styles.input} type="text" placeholder="Введите текст" onChange={(e) => dispatchInput({type: 'SET_TEXT', payload: e.target.value})}/>
                </form>
                <button className={styles.createButton} onClick={() => {
                    onAdd({title: inputState.title, text: inputState.text});
                    dispatchInput({type: 'RESET'});
                }}
                > Добавить </button>
            </div>
        </div>
    )
};

export default Modal;