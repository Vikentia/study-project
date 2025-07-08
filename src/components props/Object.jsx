import React from 'react'

const Object = ({obj}) => {
    const {name, age, isMan} = obj;
    
  return (
    <div>
        <p>Имя: {name}</p>
        <p>Возраст: {age}</p>
        <p>Пол: {isMan?'мужской':'женский'}</p>
        </div>
  )
}

export default Object