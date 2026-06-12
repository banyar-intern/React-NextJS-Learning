import React from 'react'
import styles from "./style.module.css"
export default function page() {
  return (
    <div className={styles.bg}>
        <h1 className={styles.textWhite}>Hello Style</h1>
        <button className='bg-pink-500 text-white px-5 rounded-md'>Click</button>
    </div>
  )
}
