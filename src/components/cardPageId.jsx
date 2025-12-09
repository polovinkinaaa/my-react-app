import React, {useEffect, useCallback} from "react";
import {useNavigate, useParams} from 'react-router-dom';
import Card from "./card";
import {useDispatch, useSelector} from "react-redux";
import {fetchCards, pressLike} from "../store/actions/cardsActions";
import styles from '../styles/CardPageId.module.scss'



export function CardPage() {

    const dispatch = useDispatch();
    const { articleId } = useParams();
    const { data, isLoading } = useSelector(state => state.cards);
    const navigate = useNavigate();
    const index = data.findIndex(data => data.articleId === parseInt(articleId));
    const card = data[index];

    useEffect(() => {
        if (data.length === 0) {
            dispatch(fetchCards())
        }
    }, []);

    useEffect(() => {
        const visitTime = new Date().toLocaleString();
        const logMessage = `👤 Пользователь посетил карточку с ID: ${articleId}, время: ${visitTime}`;
        console.info(logMessage);
    }, []);

    const changeLike = useCallback((index) => {
        dispatch(pressLike(index));
    }, []);

    const openCardMenu = () => {
        navigate('/articles/');
    }

    return (
        <div>
        {
            isLoading ? (
                <h1>Загрузка...</h1>
            ) : (index === -1 ? (
                    <h1>Карта не найдена</h1>
                ) : (
                    <div>
                    <h1>Это страница с номером {articleId}</h1>
                    <Card key={index} likeId={index} {...card}
                          onLike={() => changeLike(index)}
                          isOnCardPage={true}
                    />
                    </div>
                )
            )
        }
            <button className={styles.returnButton} onClick={openCardMenu}>
                Открыть меню со всеми карточками
            </button>
        </div>
    );
}