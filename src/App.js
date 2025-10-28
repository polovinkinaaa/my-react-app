import React from "react";
import {MyComponent} from "./components/cards";
import styles from './App.module.scss'

function App() {
    return (
        <div className={styles.container}>
            <h1 className={styles.pageHeading}> Голосование открыто</h1>
            <h3 className={styles.textHeading}>Не забудьте проголосовать за понравившийся вариант, а можно даже за несколько.
                Голосование продлится еще пару дней. Торопитесь!</h3>
            <MyComponent />
        </div>
    );
}

export default App;
