import React, { useCallback } from 'react'

const CounterButton = ({ setCount }) => {

    const handleClick = useCallback(() => {
        setCount(prev => prev + 1)
    }, [setCount]
    )
    return (
        <div>
            <button onClick={handleClick}>+1</button>
        </div>
    )
}

export default CounterButton