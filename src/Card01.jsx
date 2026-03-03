import React from 'react'
import { useState } from 'react'

const Card01 = ({name, job, icon}) => {
  let [liked, setLiked] = useState(false);
  return (
    <div className='card'>
      <p>{icon}</p>
      <h4>{name}</h4>
      <p>{job}</p>
      <button onClick={() =>setLiked(!liked)} style={{
        background: liked ? 'gray' : 'pink',
        color: liked ? 'red' : 'blue',
        borderRadius: 20,
        padding:'0.2rme 1rem'
      }}>{liked ? '♥좋아요' : '♡안좋아요'}</button>
    </div>
  )
}

export default Card01