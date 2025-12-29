import React from 'react'
import { NavLink } from "react-router-dom";
import "./Header.css"

const Header = () => {
  return (
    <header className="header">
      <div className="logo">Todo</div>

      <nav className="nav">
        <NavLink to="/" end className="nav-link">
          Home
        </NavLink>
        <NavLink to="/create" className="nav-link">
          Create
        </NavLink>
        <NavLink to="/completed" className="nav-link">
          Completed
        </NavLink>
      </nav>
    </header>
  )
}

export default Header