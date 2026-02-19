import React from 'react'

const Failure = () => {
  return (
    <div className='py-30'>
      <h1 className="text-2xl font-bold text-red-600">Payment Failed</h1>
      <p className="text-gray-700 mt-4">Your payment was not successful. Please try again.</p>
    </div>
  )
}

export default Failure
