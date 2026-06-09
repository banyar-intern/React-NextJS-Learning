import React from 'react'
import { Outlet } from 'react-router'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import Navigation from './../../components/Navigation';

export default function ConcertsLayout() {
  return (
    <div>
        <Navigation/>
        <Header/>
        <Outlet />
        <Footer/>
    </div>
  )
}
