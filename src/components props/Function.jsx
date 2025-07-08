import React from 'react'

const Function = ({ func, word: w }) => {
    return (
        <div>Цвет наоборот: {func(w)}</div>
    )
}

export default Function