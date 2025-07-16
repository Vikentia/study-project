import React from 'react'

const InputCounter = ({ count, setInputValue, handleUpdate }) => {
    return (
        <div>
            <em>Показать   </em>
            <input type='number' min={1} max={50} defaultValue={count} onChange={e => setInputValue(e.target.value)} />
            <button onClick={handleUpdate}>Обновить</button>
        </div>
    )
}

export default InputCounter