import React, { useState } from 'react'
import style from '../App.module.scss'

const CartItems = () => {

    const [cart, setCart] = useState([
        { id: 1, title: "Футболка", count: 1 },
        { id: 2, title: "Кепка", count: 2 },
        { id: 3, title: "Шорты", count: 5 },
    ]);

    const increaseItem = (id) => {
        setCart(prev => prev.map(
            el => el.id === id ? { ...el, count: el.count + 1 } : el
        ))
    }

    const deleteItem = (id) => {
        setCart(prev => prev.filter(el => el.id !== id))
    }

    const deleteCart = () => setCart([])

    return (
        <div className={`${style.block} ${style.cartItems}`}>
            <p>Корзина товаров</p>
            {cart.map((el,ind) => {
                return (
                    <div key={ind} className={style.cart}>
                        <p>{el.title} (Количество: {el.count} )</p>
                        <button onClick={() => increaseItem(el.id)}>+1</button>
                        <button onClick={() => deleteItem(el.id)}>Удалить</button>
                    </div>
                )
            })}
            <button onClick={deleteCart}>Очистить корзину</button>
        </div>
    )
}

export default CartItems