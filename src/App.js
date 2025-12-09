import React from "react";
import {Menu} from "./components/menu.jsx";
import styles from './App.module.scss'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/homePage.jsx';
import {CardPage} from "./components/cardPageId.jsx";
import NotFound from "./components/notFound.jsx";

function App() {
    return (
        <BrowserRouter>
            <div className={styles.container}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/articles" element={<Menu />} />
                <Route path="/articles/:articleId" element={<CardPage />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
