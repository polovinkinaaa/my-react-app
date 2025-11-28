import React from 'react';
import styles from "../styles/HomePage.module.scss"
import {useNavigate} from "react-router-dom";

const Home = () => {

    const navigate = useNavigate();

    const openMenuPage = () => {
        navigate('/articles/');
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.pageHeading} >Это домашняя страница Голосования 🎉 </h1>
            <div className={styles.textHeading}>
                Привет! Мы проводим голосование среди участников.
                Познакомьтесь с вариантами, проголосуйте за понравившиеся и поддержите идеи. Голосование продлится пару дней — не упустите!
            </div>
            <div className={styles.main}>
                <button className={styles.nextButton} onClick={openMenuPage}>
                    Перейти к голосованию →
                </button>
            </div>
        </div>
    );
};

export default Home;