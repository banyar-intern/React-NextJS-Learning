import React from 'react'
const getData = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {next: {revalidate: 10}})
    if(!res.ok) {
        throw new Error("Failed to fetch")
    }
    return res.json();
}

export default async function page() {
   const data = await getData()
  return (
    <div>
        <h1>Data Fetch {new Date().toLocaleTimeString()}</h1>
        <ul>
            {data.map(data => <li key={data.id}>{data.id} - {data.title}</li>)}
        </ul>
    </div>
  )
}
