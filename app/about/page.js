import Link from 'next/link'
import React from 'react'

const aboout = () => {
  return (
    <div>
       kya bolti public
        <Link href={"/Services/webser"} >nested routing</Link>
    </div>
  )
}

export default aboout
