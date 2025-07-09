import React, { useState } from 'react'

const Counter = () => {
    const [count, setCount] = useState(0)

    const handleClick = () => setCount(prev => prev + 1)

    return (
        <>
            <div>Счетчик: {count}</div>
            <button onClick={handleClick}>Увеличить</button>
        </>
    )
}

export default Counter