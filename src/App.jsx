import './App.css'
import React from 'react'
import ProfileCard from './ProfileCard'

function App() {
  return (
    <div className="app">
      <h1>React Profile Card 🪪</h1>
      <p>Edit <code>ProfileCard.jsx</code> to create your own profile!</p>
      <ProfileCard name = "Nalini" major = "CS" hobby = "Swimming"/>
    </div>
  )
}

export default App
