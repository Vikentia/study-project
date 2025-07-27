import React, { memo, useCallback } from 'react'

const CartItem = ({ el, increaseItem, deleteItem }) => {

    console.log('rerender', el.title);

    const callbackIncreaseItem = useCallback(() => increaseItem(el.id),[increaseItem, el.id])
    const callbackDeleteItem = useCallback(() => deleteItem(el.id),[deleteItem, el.id])
    return (
        <div>
            <p>{el.title} (Количество: {el.count} )</p>
            <button onClick={callbackIncreaseItem}>+1</button>
            <button onClick={callbackDeleteItem}>Удалить</button>
        </div>
    )
}

export default memo(CartItem, (prevProps, nextProps) => prevProps.el.count === nextProps.el.count)
