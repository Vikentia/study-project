import React from 'react'

const SearchInput = ({ searchInput, setSearchInput }) => {
    return (
        <div>
            <input value={searchInput} onChange={(e) => setSearchInput(e.target.value)} placeholder='Введите блюдо'/>
        </div>
    )
}

export default SearchInput