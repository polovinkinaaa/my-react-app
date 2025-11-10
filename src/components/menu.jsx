import React, {useState, useEffect} from 'react'

import {getArticles} from '../assets/helpers/get-articles'
import Card from "./card.jsx";
import Modal from "./modal.jsx";
import styles from "../styles/Menu.module.scss"
import {getComments} from "../assets/helpers/get-comments-by-article";

export function MyComponent() {
    const [data, setData] = useState([])
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        getArticles().then(fetchedData => {
            const cardWithTime = fetchedData.map(article => ({
                ...article,
                cardTime: new Date().toLocaleString()
            }));
            setData(cardWithTime);
        })
        }, []);


    const addCard = (newCard) => {
        const articleId = 17;
        const cardToAdd = {articleId, ...newCard, currentLikes: 0, commentsCount:0, cardTime: new Date().toLocaleString()};
        setData([...data, cardToAdd]);
        setIsModalOpen(false);
    };

    const openModal = () => setIsModalOpen(true)

    const closeModal = () => setIsModalOpen(false);

    let modalContent;
    if (isModalOpen) {
        modalContent = <Modal onClose={closeModal} onAdd={addCard} />;
    } else {
        modalContent = null;
    }

    return (
        <div className={styles.main}>
            {data.length > 0 ? (
                data.map((article, index) => (
                    <Card key={index} likeId={index} {...article}/>
                ))
            ) : (
                <div> Прогрузка карточек... </div>
            )}
                <button className={styles.openButton} onClick={openModal}> Создать еще 1 карточку </button>
                {modalContent}
        </div>
    );
}