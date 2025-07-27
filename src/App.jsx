import { useState, useCallback } from 'react'
import SearchInput from './components/SearchInput'
import ItemList from './components/ItemList'
import CounterButton from './components/CounterButton'
import './App.css'

function App() {
  const [searchInput, setSearchInput] = useState('')
  const [count, setCount] = useState(0)
  const [list, setList] = useState([
    { id: 1, title: "Пицца" },
    { id: 2, title: "Суши" },
    { id: 3, title: "Бургер" },
    { id: 4, title: "Паста" },
    { id: 5, title: "Лазанья" },
    { id: 6, title: "Чизбургер" },
    { id: 7, title: "Хот-дог" },
    { id: 8, title: "Тако" },
    { id: 9, title: "Шаурма" },
    { id: 10, title: "Пельмени" },
    { id: 11, title: "Вареники" },
    { id: 12, title: "Борщ" },
    { id: 13, title: "Окрошка" },
    { id: 14, title: "Салат Цезарь" },
    { id: 15, title: "Оливье" },
    { id: 16, title: "Греческий салат" },
    { id: 17, title: "Картошка фри" },
    { id: 18, title: "Куриные крылышки" },
    { id: 19, title: "Наггетсы" },
    { id: 20, title: "Бифштекс" },
    { id: 21, title: "Стейк" },
    { id: 22, title: "Форель на гриле" },
    { id: 23, title: "Лосось" },
    { id: 24, title: "Тунец" },
    { id: 25, title: "Роллы" },
    { id: 26, title: "Темпура" },
    { id: 27, title: "Удон" },
    { id: 28, title: "Рамен" },
    { id: 29, title: "Соба" },
    { id: 30, title: "Чахохбили" },
    { id: 31, title: "Хачапури" },
    { id: 32, title: "Плов" },
    { id: 33, title: "Манты" },
    { id: 34, title: "Самса" },
    { id: 35, title: "Шашлык" },
    { id: 36, title: "Хинкали" },
    { id: 37, title: "Том Ям" },
    { id: 38, title: "Пад Тай" },
    { id: 39, title: "Фо Бо" },
    { id: 40, title: "Буррито" },
    { id: 41, title: "Кесадилья" },
    { id: 42, title: "Энчилада" },
    { id: 43, title: "Рататуй" },
    { id: 44, title: "Жаркое" },
    { id: 45, title: "Котлеты" },
    { id: 46, title: "Гуляш" },
    { id: 47, title: "Карри" },
    { id: 48, title: "Курица терияки" },
    { id: 49, title: "Говядина по-китайски" },
    { id: 50, title: "Рис с овощами" },
    { id: 51, title: "Ризотто" },
    { id: 52, title: "Кускус" },
    { id: 53, title: "Омлет" },
    { id: 54, title: "Яичница" },
    { id: 55, title: "Блины" },
    { id: 56, title: "Оладьи" },
    { id: 57, title: "Тост с авокадо" },
    { id: 58, title: "Гранола" },
    { id: 59, title: "Каша" },
    { id: 60, title: "Сырники" },
    { id: 61, title: "Йогурт" },
    { id: 62, title: "Мюсли" },
    { id: 63, title: "Творог" },
    { id: 64, title: "Пирог" },
    { id: 65, title: "Чизкейк" },
    { id: 66, title: "Тирамису" },
    { id: 67, title: "Эклер" },
    { id: 68, title: "Маффин" },
    { id: 69, title: "Круассан" },
    { id: 70, title: "Пончики" },
    { id: 71, title: "Мороженое" },
    { id: 72, title: "Шоколад" },
    { id: 73, title: "Конфеты" },
    { id: 74, title: "Печенье" },
    { id: 75, title: "Зефир" },
    { id: 76, title: "Маршмеллоу" },
    { id: 77, title: "Вафли" },
    { id: 78, title: "Медовик" },
    { id: 79, title: "Наполеон" },
    { id: 80, title: "Меренга" },
    { id: 81, title: "Чай" },
    { id: 82, title: "Кофе" },
    { id: 83, title: "Капучино" },
    { id: 84, title: "Латте" },
    { id: 85, title: "Матча" },
    { id: 86, title: "Лимонад" },
    { id: 87, title: "Кола" },
    { id: 88, title: "Смузи" },
    { id: 89, title: "Фреш" },
    { id: 90, title: "Молочный коктейль" },
    { id: 91, title: "Компот" },
    { id: 92, title: "Кисель" },
    { id: 93, title: "Минеральная вода" },
    { id: 94, title: "Газировка" },
    { id: 95, title: "Айран" },
    { id: 96, title: "Кефир" },
    { id: 97, title: "Морс" },
    { id: 98, title: "Сангрия" },
    { id: 99, title: "Мохито" },
    { id: 100, title: "Какао" }
  ])

  const memoizedSetSearchInput = useCallback(setSearchInput, []);

  return (
    <>
      <p>Счетчик: {count}</p>
      <CounterButton setCount={setCount} />
      <SearchInput searchInput={searchInput} setSearchInput={memoizedSetSearchInput} />
      <ItemList searchInput={searchInput} list={list} />
    </>
  )
}

export default App
