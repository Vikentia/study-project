import React from 'react'

const Array = ({ arr }) => {
    return (
        <div>
            <h6>Список цветов:</h6>
            <ul>
                {arr.map((el, i) => <li key={i}>{el}</li>)}
            </ul>
        </div>
    )
}

export default Array