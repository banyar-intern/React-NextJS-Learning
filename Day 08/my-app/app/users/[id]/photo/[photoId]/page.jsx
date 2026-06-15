import React from 'react'

export default async function PhotoDetailPage({params}) {
    const { id, photoId } = await params
  return (
    <div>Photo Detail Page {id}, {photoId}</div>
  )
}
