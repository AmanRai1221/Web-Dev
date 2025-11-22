"use client"

import React from 'react'

const page = () => {
  return (
    <div>
      <div className='container'>
        <h1>About Page</h1>
        <p>This is the about page of our application.</p>

        <style jsx>{`
        .container {
          padding: 20px;
          background-color: red;
          color: white;
        }
      `}
        </style>
      </div>
      <div className="container">
        <h2>More Information</h2>
      </div>
    </div >

  )
}

export default page
