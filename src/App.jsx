import React from 'react'
import MarkList from './MarksList.jsx'
import AddMarks from './AddMarks.jsx'

export default function App() {
  return (
    <div className="app=container">
      <h1>Welcome to KL University Marks Portal</h1>
      <AddMarks/>
      <MarkList/>
    </div>
  )
}
