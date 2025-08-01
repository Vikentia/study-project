import { useContext } from 'react'
import Header from './components/Header'
import UserProfile from './components/UserProfile'
import { LanguageProvider } from './contexts/LanguageContext'
import { ThemeContext } from './contexts/ThemeContext'
import style from './style/theme.module.scss'

import './App.css'

function App() {
  const { theme } = useContext(ThemeContext)

  return (

    <LanguageProvider>
      <div className={style[`theme-${theme}`]}>
        <Header />
        <UserProfile />
      </div>
    </LanguageProvider>


  )
}

export default App
