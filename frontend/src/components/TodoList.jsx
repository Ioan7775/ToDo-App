import React from 'react'
import "./TodoList.css";
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { fetchData } from '../thunks'

const TodoList = () => {
  const dispatch = useDispatch()
  const { data, loading, error } = useSelector((state) => state.data)

  useEffect(() => {
    dispatch(fetchData())
    console.log("useEffect called");
  }, [dispatch])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>
  console.log("aici",data);
  return (
    <section className="todo-list">
      <h1 className="todo-list__title">Todo List</h1>
      <div className="todo-grid">
        <div className="todo-grid__header">Title</div>
        <div className="todo-grid__header">Type</div>
        <div className="todo-grid__header">Created At</div>
        {
        data.map((todo) => (
          <React.Fragment key={todo.id}>
            <div className="todo-grid__cell">{todo.title}</div>
            <div className="todo-grid__cell todo-grid__pill">{todo.type}</div>
            <div className="todo-grid__cell">{todo.created_at}</div>
          </React.Fragment>
        ))
        }
      </div>
    </section>
  )
}

export default TodoList
