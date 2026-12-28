import React from 'react'
import Nav from './Nav'
import { Outlet } from 'react-router-dom'

const AppLayout = () => {
  return (
    <div className="flex flex-col w-screen min-h-screen pb-4">
        <Nav />
        <main>
            <Outlet />
        </main>
    </div>
  )
}

export default AppLayout