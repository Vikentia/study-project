import Number from '../components props/Number'
import String from '../components props/String'
import Boolean from '../components props/Boolean'
import Object from '../components props/Object'
import Function from '../components props/Function'
import Array from '../components props/Array'

import styles from './PageWithProps.module.scss'


const PageWithProps = () => {
    let num = Math.round(Math.random(1, 100) * 3)
    let arr = ['красный', 'желтый', 'зеленый', 'синий']
    let bool = !!num
    let obj1 = {
        name: 'Alex',
        age: 30,
        isMan: true
    }
    const func = (w) => {
        return w.split('').reverse().join('')
    }

    return (
        <div className={styles}>
            <Number num={num} />
            <Boolean bool={bool} />
            <String word={arr[num]} />
            <Function func={func} word={arr[num]} />
            <Object obj={obj1} />
            <Array arr={arr}/>
        </div>
    )
}

export default PageWithProps