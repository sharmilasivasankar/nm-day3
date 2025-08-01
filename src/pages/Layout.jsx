import React from 'react'
import { Outlet,Link } from 'treact-router-dom';
export default function Layout() {
  return (
    <div>
      <nav>
        <ul>
            <li><link>Home</link></li>
            <li><link>About</link></li>
            <li><link>Contac</link>t</li>
        </ul>
      </nav>
      <outlet/>
    </div>
  )
}
