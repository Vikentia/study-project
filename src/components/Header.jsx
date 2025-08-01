import React, { useContext } from 'react'
import ControlsPanel from './ControlsPanel'
import { translations } from '../translations'
import { LanguageContext } from '../contexts/LanguageContext'

const Header = () => {

    const { language } = useContext(LanguageContext)
    
    return (
        <div>
            <ControlsPanel />
            <h3 >{translations[language].welcome}</h3>

            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab recusandae quasi eaque? Et sunt iste praesentium id. Maxime obcaecati minima alias ipsam ipsum dolores</p>
        </div>
    )
}

export default Header