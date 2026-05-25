import React, { useState, useEffect } from 'react'
import axios from 'axios'

const Feed = () => {

    const [posts, setpost] = useState([
    //     {
    //     id: "1",
    //     image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1170&q=80",
    //     caption: "Beautiful scenery"
    // }
])

    useEffect(() => {

        axios.get("http://localhost:3000/posts")
            .then((res) => {
                setpost(res.data.posts)
            })
            .catch((err) => {
                console.log(err)
            })

    }, [])
    return (

        <section className='feed-section'>

            <h1 className='feed-heading'>
                Latest Posts
            </h1>

            <div className='feed-container'>

                {
                    posts.length > 0 ? (posts.map((post) => (
                        <div key={post._id} className='post-card'>
                            <img src={post.image} alt={post.caption} />
                            <div className='post-content'>
                                <p>{post.caption}</p>
                            </div>
                        </div>
                    ))

                    ) : (

                        <h1 className='empty-post'>
                            No Posts Available
                        </h1>
                    )
                }
            </div>
        </section>
    )
}
export default Feed