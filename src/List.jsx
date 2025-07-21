import React from 'react'

const List = ({ foods, setFoods }) => {
    const handleClick = (food) => {
        const updateFood = {
            ...food, title: `!!! ${food.title}`
        }
        setFoods(prev => prev.map(el => el.id === food.id ? updateFood : el))
    }

    return (
        <ul>
            {foods.map(food => {
                return (
                    <li key={food.id}>
                        {food.title} : {food.price}$
                        <button onClick={() => handleClick(food)}>+!!!</button>
                    </li>
                )
            })}
        </ul >
    )
}

export default List