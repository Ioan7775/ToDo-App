import React from 'react'
import "./style.css"
import TodoList from '../components/TodoList'

const Home = () => {
  return (
    <div className="home__container">
      <TodoList />
    </div>
  )
}

export default Home