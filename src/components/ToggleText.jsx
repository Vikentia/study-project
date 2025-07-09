import React, { useState } from 'react'

const ToggleText = () => {

    const [toggle, setToggle] = useState(true)
    const handleClick = () => setToggle(prev => !prev)

    return (
        <>
            {toggle && <p>Текст, который можно скрыть</p>}
            <button onClick={handleClick}>{toggle ? "Скрыть текст" : "Показать текст"}</button>
        </>
    )
}

export default ToggleText