import React from 'react'

function Review({params}) {
  return (
    <div>Review {params.reviewId} for product {params.productId}</div>
  )
}

export default Review