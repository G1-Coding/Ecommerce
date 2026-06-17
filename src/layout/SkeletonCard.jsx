import React from 'react'

export default function SkeletonCard() {
  return (
    <div className="animate-pulse shadow rounded-md">
      
      {/* Image */}
      <div className="bg-gray-300 h-[300px] w-full rounded-t-md"></div>

      {/* Price */}
      <div className="flex gap-2 px-3 mt-3">
        <div className="h-4 w-20 bg-gray-300 rounded"></div>
        <div className="h-3 w-16 bg-gray-200 rounded"></div>
      </div>

      {/* Title */}
      <div className="px-3 mt-3 mb-4">
        <div className="h-4 w-[80%] bg-gray-300 rounded"></div>
      </div>

    </div>
  )
}