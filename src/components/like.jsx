import React, { useState, useEffect } from 'react';
import '../styles/Like.css'

const Like = (props) =>{
    {
        const [likes, setLikes] =  useState(Array(props.length).fill(false));
        const MapId = `like-${props.id}`;
        const pressLike = (i) => {
            setLikes((prev) => {
                const newLikes = [...prev];
                newLikes[i] = !newLikes[i];
                return newLikes;
            });
        };
        return (
            <div className={`${MapId} card`}>
                <h2> Участник {props.title}</h2>
                <h3> {props.text} </h3>
                <div className='result'>
                    <button className={likes[props.id] ? 'liked' : ''}  onClick={() => pressLike(props.id)}> {} </button>
                    <h4>{props.currentLikes + (likes[props.id] ? 1 : 0)} likes</h4>
                </div>
            </div>
        );
    }
}

export default Like;