import React, {useState, useEffect} from 'react'
import { useSelector } from 'react-redux';

import {getArticles} from '../assets/helpers/get-articles'
import Card from "./card.jsx";
import Modal from "./modal.jsx";
import styles from "../styles/Menu.module.scss"

export function MyComponent() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { data, likedStates, sortBy, isLoading, error } = useSelector(state => state.cards);


    useEffect(() => {
        getArticles().then(fetchedData => {
            const cardWithTime = fetchedData.map(article => ({
                ...article,
                cardTime: new Date().toISOString()
            }));
            //setData(cardWithTime);
            //setLikedStates(new Array(cardWithTime.length).fill(false));
        })
    }, []);

    useEffect(() => {
        const { sortedCards, sortedLikes } = sortCards(data, likedStates);
        //setData(sortedCards);
        //setLikedStates(sortedLikes);
        console.log(sortedCards)
    }, [sortBy, likedStates.filter(Boolean).length])


    const addCard = (newCard) => {
        const articleId = 17;
        const cardToAdd = {articleId, ...newCard, currentLikes: 0, commentsCount:0, cardTime: new Date().toISOString()};
        //setData([...data, cardToAdd]);
        setIsModalOpen(false);
        //setLikedStates([...likedStates, false]);
    };

    const changeLike = (index) => {
        /*setLikedStates(prev => {
            const newLikes = [...prev];
            newLikes[index] = !(prev[index]);
            return newLikes;
        });*/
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
            //setSortBy('likes');
        } else {
            //setSortBy('date');
        }
    }

    const sortCards = (prevDate, prevLikedArray) => {
        if (prevDate) {
            let index = prevDate.map((_, i) => i)
            if (sortBy === 'date') {
                index.sort((a, b) => new Date(prevDate[a].cardTime) - new Date(prevDate[b].cardTime));
            } else {
                index.sort((a, b) => (prevLikedArray[b] + prevDate[b].currentLikes) - (prevLikedArray[a]+prevDate[a].currentLikes));
            }
            const sortedLikes = index.map(i => prevLikedArray[i]);
            const sortedCards = index.map(i => prevDate[i]);
            return {sortedCards, sortedLikes};
        } else {
            return {sortedCards: [], sortedLikes: []};
        }
    };

    const updateText = (index, newText) => {
        /*setData(prev => {
            const newData = [...prev];
            newData[index].text = newText;
            return newData;
        });*/
    };

    const updateTitle = (index, newText) => {
        /*setData(prev => {
            const newData = [...prev];
            newData[index].title = newText;
            return newData;
        });*/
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
                        <Card key={index} likeId={index} {...article} liked={likedStates[index]}
                              onLike={() => changeLike(index)}
                              onTextChange={(newText) => updateText(index, newText)}
                              onTitleChange={(newTitle) => updateTitle(index, newTitle)}
                        />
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