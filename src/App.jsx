import UserProfile from './components/UserProfile'
import TodoList from './components/TodoList'
import CartItems from './components/CartItems'

import style from './App.module.scss'

function App() {

  return (
    <div className={style.container}>
      <UserProfile />
      <TodoList />
      <CartItems />
    </div>
  )
}

export default App
