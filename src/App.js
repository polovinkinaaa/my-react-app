import './styles/Like.css';
import React from "react";
import taskData from './assets/mock-data.json'
import Like from "./components/like.jsx";

function App() {
    return (
        <div className="container">
            <h1 className='page-heading'> Голосование открыто</h1>
            <h3 className='text-heading'>Не забудьте проголосовать за понравившийся вариант, а можно даже за несколько.
                Голосование продлится еще пару дней. Торопитесь!</h3>
            {taskData.map((item, index) => (
                <Like id = {index} {...item}/>
            ))}
        </div>
    );
}

export default App;
