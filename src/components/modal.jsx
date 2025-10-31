import React, { useState } from 'react';
import '../styles/Modal.module.scss'
import styles from '../styles/Modal.module.scss'

const Modal = ({onClose, onAdd}) => {
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');

    return (
        <div className ={styles.modalWindow}>
            <div className ={styles.menu}>
                <button className={styles.closeButton} onClick={onClose}> x </button>
                <h4> Для участия в голосовании можете предложить свою кандидатуру </h4>
                <form>
                    <div> Название: </div>
                    <input className={styles.input} type="text" placeholder="Введите название" onChange={(inf) => setTitle(inf.target.value)} />
                    <div> Текст: </div>
                    <input className={styles.input} type="text" placeholder="Введите текст" onChange={(inf) => setText(inf.target.value)}/>
                </form>
                <button className={styles.createButton} onClick={() => onAdd({ title, text })}> Добавить </button>
            </div>
        </div>
    )
};

export default Modal;