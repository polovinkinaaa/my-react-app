import React from "react";
import {MyComponent} from "./components/menu";
import styles from './App.module.scss'

function App() {
    return (
        <div className={styles.container}>
            <h1 className={styles.pageHeading}> Голосование открыто</h1>
            <MyComponent />
        </div>
    );
}

export default App;
