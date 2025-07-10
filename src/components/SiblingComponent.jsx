import {useState} from 'react'

const SiblingComponent = () => {
    const [text, setText] = useState('Пишите код!')

    return (
        <>
            <div>Текущий текст: {text}</div>
            <button onClick={() => setText('REDEV')}>Изменить текст</button>
        </>
    )
}

export default SiblingComponent