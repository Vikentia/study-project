import React from 'react'

const ChildComponent = ({name, counter}) => {
  return (
    <div>Привет, {name}! Текущий счетчик: {counter}</div>
  )
}

export default ChildComponent