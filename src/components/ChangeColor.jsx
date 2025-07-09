import { useState } from 'react'

const ChangeColor = () => {
    const [color, setColor] = useState('red')
  
    const handleChangeColor = () => setColor(color == 'red' ? 'blue' : 'red')

    return (
        <>
            <p style={{'color':color}}>Текст, который меняет цвет</p>
            <button onClick={handleChangeColor}>Сменить цвет</button>
        </>
    )
}

export default ChangeColor