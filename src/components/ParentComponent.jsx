import { useState } from 'react'
import ChildComponent from './ChildComponent'
import SiblingComponent from './SiblingComponent'

const ParentComponent = () => {
    const [counter, setCounter] = useState(0)

    return (
        <>
            <p>Счетчик: {counter}</p>
            <button onClick={() => setCounter(prev => prev + 1)}>Увеличить</button>
            <button onClick={() => counter > 0 && setCounter(prev => prev - 1)}>Уменьшить</button>
            <button onClick={() => setCounter(0)}>Сбросить</button>
            <button onClick={() => setCounter(Math.round(Math.random() * 10))}>Случайное значение</button>

            <ChildComponent name='Mentor' counter={counter}/>
            <SiblingComponent />
        </>
    )
}

export default ParentComponent