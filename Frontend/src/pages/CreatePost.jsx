import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const CreatePost = () => {

  const navigate = useNavigate()

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      const formData = new FormData(e.target)

      const res = await axios.post(
        "http://localhost:3000/create-post",
        formData
      )

      console.log(res)

      alert("Post created successfully ✅")

      e.target.reset()

      navigate('/feed')

    } catch (err) {

      console.log(err)

      alert("Error creating post ❌")
    }
  }

  return (

    <section className='create-post-section'>

      <div className='post-wrapper'>


        <div className='left-side'>

          <h1 className='heading'>
            Create Post
          </h1>

          <p className='sub-heading'>
            Share your memories with the world ✨
          </p>

        </div>


        <div className='right-side'>

          <form
            onSubmit={handleSubmit}
            className='post-form'
          >

            <input
              type="file"
              name='images'
              accept='image/*'
              required
            />

            <input
              type="text"
              name='caption'
              placeholder='Enter the caption'
              required
            />

            <button type='submit'>
              Submit
            </button>

          </form>

        </div>

      </div>

    </section>
  )
}

export default CreatePost