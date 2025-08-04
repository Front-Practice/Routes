import React from 'react'
import notFoundsvg from '../assets/notFound.svg'

const NotFound = () => (
  <div className='flex items-center justify-center'>
    <img src={notFoundsvg} alt="404"  className=''/>
    <h2>Page Not Found</h2>
  </div>
)

export default NotFound