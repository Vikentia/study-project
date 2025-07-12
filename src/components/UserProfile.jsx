import React, { useState } from 'react'
import style from '../App.module.scss'

const UserProfile = () => {
    const [user, setUser] = useState({
        name: 'Иван',
        age: 25,
        isActive: false,
    })
    const changeName = () => {
        setUser(prev => ({ ...prev, name: 'Ваня' }));
    }
    const changeAge = () => {
        setUser(prev => ({ ...prev, age: prev.age + 1 }));
    }
    const changeStatus = () => {
        setUser(prev => ({ ...prev, isActive: !prev.isActive }));
    }

    return (
        <div className={style.block}>
            <p>Имя: {user.name}</p>
            <p>Возраст: {user.age}</p>
            <p>Активен: {user.isActive ? "Да" : "Нет"}</p>
            <button onClick={changeName}>Сменить имя</button>
            <button onClick={changeAge}>Увеличить возраст</button>
            <button onClick={changeStatus}>Переключить активность</button>
        </div>
    )
}

export default UserProfile