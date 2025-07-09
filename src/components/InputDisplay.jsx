import { useState } from 'react'

const InputDisplay = () => {

    const [value, setValue] = useState('')

    return (
        <>
            <input onChange={(e) => setValue(e.target.value)} value={value}></input>
            <div>Значение из строки ввода: {value}</div>
        </>
    )
}

export default InputDisplay