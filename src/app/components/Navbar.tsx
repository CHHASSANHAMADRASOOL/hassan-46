import React from 'react'
import Link from 'next/link'
const page = () => {
  return (
    <div>
      <pre>
        <Link href = "/"  >HOME</Link>                                                  <Link href = "/"  > ABOUT</Link>                                           <Link href ="/" > CONTACT</Link>
      </pre>
    </div>
  )
}

export default page
