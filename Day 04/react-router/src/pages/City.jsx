import React from 'react'
import { useParams } from 'react-router-dom'

export default function City() {
    const { city } = useParams()
  return (
    <div>Welcome to {city}</div>
  )
}
