import React, { useContext } from 'react'
import { LanguageContext } from '../contexts/LanguageContext'
import { translations } from '../translations'

const UserProfile = () => {
    const {language} = useContext(LanguageContext)
  return (
    <h3>{translations[language].profile}</h3>
  )
}

export default UserProfile