import React, { useState } from 'react'
import style from '../App.module.scss'
import TaskItem from './TaskItem';

const TodoList = () => {

    const [tasks, setTasks] = useState(["Купить хлеб", "Погулять с собакой", 'Вынести мусор']);
    const arrayTasks = ['Купить книгу', 'Прогуляться', 'Выполнить домашку', 'Поругаться с соседями', 'Сварить пельмени']

    const addTask = () => {
        setTasks(prev => [...prev, arrayTasks[Math.floor(Math.random() * 4)]])
    }
    const deleteLastTask = () => {
        setTasks(prev => prev.slice(0, -1))
    }

    return (
        <div className={style.block}>
            <p>Список задач</p>
            <ul>
                {tasks.map((task, i) => <TaskItem key={i} task={task}/>)}
                <button onClick={addTask}>Добавить задачу</button>
                <button onClick={deleteLastTask}>Удалить последнюю задачу</button>
            </ul>

        </div>
    )
}

export default TodoList