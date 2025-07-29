import UserProfile from './components/UserProfile'
import TodoList from './components/TodoList'
import CartItems from './components/CartItems'
import { useTheme } from './components/ThemeContext'

import style from './App.module.scss'

function App() {

  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`${style.container} ${style[theme]}`}>
      <label>
        <input
          type="checkbox"
          checked={theme === 'dark'}
          onChange={toggleTheme}
        />
        Темная тема
      </label>
      <UserProfile />
      <TodoList />
      <CartItems />
    </div>
  )
}

export default App
