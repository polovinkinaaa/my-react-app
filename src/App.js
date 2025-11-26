import React from "react";
import {Menu} from "./components/menu";
import styles from './App.module.scss'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/homePage.jsx';
import {CardPage} from "./components/cardPageId";

function App() {
    return (
        <BrowserRouter>
            <div className={styles.container}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/articles" element={<Menu />} />
                <Route path="/articles/:articleId" element={<CardPage />} />
            </Routes>
            </div>
        </BrowserRouter>
        /*
           <Route path="*" element={<NotFound />} />
        */
    );
}

export default App;
