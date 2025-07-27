import React, { memo } from 'react'

const UserInfo = ({ user }) => {
    const { name, age, isActive } = user

    console.log("Rerender from UserInfo");

    return (
        <div>
            <p>Имя: {name}</p>
            <p>Возраст: {age}</p>
            <p>Активен: {isActive ? "Да" : "Нет"}</p>
        </div>
    )
}

export default memo(UserInfo)
