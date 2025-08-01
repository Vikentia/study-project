import React, { useContext } from 'react'
import { LanguageContext } from '../contexts/LanguageContext'
import { ThemeContext } from '../contexts/ThemeContext'

const ControlsPanel = () => {
    const { toggleLanguage } = useContext(LanguageContext)
    const { toggleTheme } = useContext(ThemeContext)

    return (
        <div>
            <button onClick={toggleLanguage}>Сменить язык</button>
            <button onClick={toggleTheme}>Сменить тему</button>
        </div>
    )
}

export default ControlsPanel