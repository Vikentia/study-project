import React, { useMemo } from 'react'

const ItemList = ({ list, searchInput }) => {

    const memoizedFilteredList = useMemo(() =>  list.filter(el => el.title.toLowerCase().includes(searchInput)), [list, searchInput])

    return (
        <ul>
            {
                memoizedFilteredList.map((el) => <li key={el.id}>{el.title}</li>)
            }
        </ul>
    )
}

export default ItemList