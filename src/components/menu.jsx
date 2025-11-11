import React, {useState, useEffect} from 'react'

import {getArticles} from '../assets/helpers/get-articles'
import Card from "./card.jsx";
import Modal from "./modal.jsx";
import styles from "../styles/Menu.module.scss"

export function MyComponent() {
    const [data, setData] = useState([])
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [sortBy, setSortBy] = useState('date');
    const [likedStates, setLikedStates] = useState([]);

    useEffect(() => {
        getArticles().then(fetchedData => {
            const cardWithTime = fetchedData.map(article => ({
                ...article,
                cardTime: new Date().toLocaleString()
            }));
            setData(cardWithTime);
            setLikedStates(new Array(cardWithTime.length).fill(false));
        })
        }, []);

    useEffect(() => {
        const { sortedCards, sortedLikes } = sortCards(data, likedStates);
        setData(sortedCards);
        setLikedStates(sortedLikes);
    }, [sortBy, likedStates.filter(Boolean).length])


    const addCard = (newCard) => {
        const articleId = 17;
        const cardToAdd = {articleId, ...newCard, currentLikes: 0, commentsCount:0, cardTime: new Date().toLocaleString()};
        setData([...data, cardToAdd]);
        setIsModalOpen(false);
        setLikedStates([...likedStates, false]);
    };

    const changeLike = (index) => {
        setLikedStates(prev => {
            const newLikes = [...prev];
            newLikes[index] = !(prev[index]);
            return newLikes;
        });
    };

    const openModal = () => setIsModalOpen(true)

    const closeModal = () => setIsModalOpen(false);

    let modalContent;
    if (isModalOpen) {
        modalContent = <Modal onClose={closeModal} onAdd={addCard} />;
    } else {
        modalContent = null;
    }

    const changeSort = () => {
        if (sortBy === 'date') {
            setSortBy('likes');
        } else {
            setSortBy('date');
        }
    }

    const sortCards = (prevComments, prevLikedArray) => {
        if (prevComments) {
            let index = prevComments.map((_, i) => i)
            if (sortBy === 'date') {
                index.sort((a, b) => new Date(prevComments[a].cardTime) - new Date(prevComments[b].cardTime));
            } else {
                index.sort((a, b) => (prevLikedArray[b] + prevComments[b].currentLikes) - (prevLikedArray[a]+prevComments[a].currentLikes));
            }
            const sortedLikes = index.map(i => prevLikedArray[i]);
            const sortedCards = index.map(i => prevComments[i]);
            console.log(sortedLikes);
            return {sortedCards, sortedLikes};
        } else {
            return {sortedCards: [], sortedLikes: []};
        }
    };

    return (
        <>
            <h3 className={styles.textHeading}>Не забудьте проголосовать за понравившийся вариант, а можно даже за несколько.
                Голосование продлится еще пару дней. Торопитесь!
                {data && data.length > 0 && (
                    <button className={styles.sortButton} onClick={changeSort}>
                        Сортировка: {sortBy === 'date' ? 'по дате ↓' : 'по лайкам ↑'}
                    </button>
                )}
            </h3>
            <div className={styles.main}>
                {data && data.length > 0 ? (
                    data.map((article, index) => (
                        <Card key={index} likeId={index} {...article} liked={likedStates[index]} onLike={() => changeLike(index)}/>
                    ))
                ) : (
                    <div> Прогрузка карточек... </div>
                )}
                    <button className={styles.openButton} onClick={openModal}> Создать еще 1 карточку </button>
                    {modalContent}
            </div>
        </>
    );
}