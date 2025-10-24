import React, {useState, useEffect} from 'react'

import {getArticles} from '../assets/helpers/get-articles'
import Like from "./like.jsx";
import Modal from "./modal.jsx";

export function MyComponent() {
    const [data, setData] = useState([])
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        getArticles().then(fetchedData => setData(fetchedData))
    }, [])

    const addCard = (newCard) => {
        const articleId = 17;
        const cardToAdd = {articleId, ...newCard, currentLikes: 0, commentsCount:0};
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
        <div className="main">
                {data.length > 0 ? (
                    data.map((article, index) => (
                        <Like key={index} likeId={index} {...article} />
                    ))
                ) : (
                    <div> Прогрузка карточек... </div>
                )}
            <div className="create">
                <button className="open-button" onClick={openModal}> Создать еще 1 карточку </button>
                {modalContent}
            </div>
        </div>
    );
}