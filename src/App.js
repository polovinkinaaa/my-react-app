import React from "react";
import {MyComponent} from "./components/menu";
import styles from './App.module.scss'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/homePage.js';

function App() {
    return (
        <BrowserRouter>
            <div className={styles.container}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/articles" element={<MyComponent />} />
            </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
