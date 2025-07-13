import React, { useState, useEffect } from 'react'
import axios from 'axios'

const LifecycleFuncComponent = () => {
    const [tasks, setTasks] = useState([])
    const [count, setCount] = useState(0)

    const increase = () => {
        setCount(prev => prev + 1)
    }
    useEffect(() => {
        const options = {
            headers: {
                Accept: "application/json",
                Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImtpdGthdEBleC5jb20iLCJpZCI6MTY1NCwiaWF0IjoxNzUyNDI5Mzk2fQ.W9gqEoeG6uv5Thp_P9zJx9W88EM6wx50XkVf5E1a7K0'
            },
        }

        axios
            .get('https://todo-redev.herokuapp.com/api/todos', options)
            .then(res => setTasks(res.data))
            .catch(error => console.log(error.message))

    }, [])

    useEffect(() => {
        count % 2 === 0 && console.log('Функциональный компонент был обновлен, счетчик:', count);
    }, [count])

    useEffect(() => {
        return () => {
            console.log('Функциональный компонент будет удален');
        }
    }, [])

    return (
        <div>
            <h3>Задания:</h3>
            <ul>
                {tasks.map((el, ind) => <li key={ind}>{el.title}</li>)}
            </ul>
            <h3>Счетчик: {count}</h3>
            <button onClick={increase}>+1</button>
        </div>
    )
}

export default LifecycleFuncComponent