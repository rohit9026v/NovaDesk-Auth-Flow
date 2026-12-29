import React from 'react'
import Nav from './Nav'
import { Outlet } from 'react-router-dom'

const AppLayout = () => {
  return (
    <div>
        <Nav />
        <main>
            <Outlet />
        </main>
    </div>
  )
}

export default AppLayout