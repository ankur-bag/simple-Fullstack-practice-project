import React, { useState, useEffect } from 'react'
import axios from "axios"

const Feed = () => {
    const [posts,setPosts] = useState([
        {
            _id: "1",
            image: "https://images.unsplash.com/photo-1761839258671-6495fdc188b3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8",
            caption: "Beautiful schenery",

        }
    ])

    useEffect(()=> {
        axios.get("http://localhost:3000/posts")
        .then((res)=>{
            setPosts(res.data.posts)
        })
    },[])
  return (
    <section className= 'feed-section'>
        <h1>Your Feed</h1>
        {
            posts.length>0 ? (
                posts.map((post) => (
                    <div key={post._id} className='post-card'>
                        <img src={post.image} alt={post.caption} />
                        <p>{post.caption}</p>
                    </div>
                ))
            ): (
                <h1>No posts available</h1>
            )
        }

    </section>
  )
}

export default Feed
