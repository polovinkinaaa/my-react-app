import React, {useState, useEffect, useCallback} from 'react'
import { useSelector, useDispatch } from 'react-redux';

import Card from "./card.jsx";
import Modal from "./modal.jsx";
import styles from "../styles/Menu.module.scss"
import {pressLike, setSortBy, sortCards, fetchCards, addCard} from "../store/actions/cardsActions";
import {useNavigate} from "react-router-dom";

export function Menu() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { data, likedStates, sortBy, isLoading, error } = useSelector(state => state.cards);

    useEffect(() => {
        if (data.length === 0) {
            dispatch(fetchCards())
        }
    }, [data.length]);

    useEffect(() => {
        dispatch(sortCards());
    }, [sortBy, likedStates.filter(Boolean).length,
        data.map(card => new Date(card.cardTime)).reduce((a, b) => a + b, 0)
    ])

    const addCards = useCallback((newCard) => {
        dispatch(addCard(newCard));
        setIsModalOpen(false);
    }, []);

    const changeLike = useCallback((index) => {
        dispatch(pressLike(index), []);
    });

    const openModal = () => setIsModalOpen(true)

    const closeModal = useCallback(() => setIsModalOpen(false), []);

    const changeSort = () => {
        const newSort = (sortBy === 'date' ? 'likes' : 'date');
        dispatch(setSortBy(newSort));
    };

    const returnPage = () => {
        navigate('/');
    };

    return (
        <>
            <h1 className={styles.pageHeading}> Голосование открыто
                <button className={styles.returnButton} onClick={returnPage}>← Вернуться на домашнюю страницу</button>
            </h1>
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
                        <Card key={index} likeId={index} {...article}
                              onLike={() => changeLike(index)}
                                  isOnCardPage={false}
                        />
                    ))
                ) : (
                    <div> Прогрузка карточек... </div>
                )}
                <button className={styles.openButton} onClick={openModal}> Создать еще 1 карточку </button>
                {isModalOpen ? (
                        <Modal onClose={closeModal} onAdd={addCards} />
                    ) : (null)
                }
            </div>
        </>
    );
}