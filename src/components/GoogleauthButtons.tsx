"use client"
import { signIn, signOut } from 'next-auth/react'
import React from 'react'
import { useSession } from 'next-auth/react'
const Googlesignin = () => {
  const session = useSession();
  return (
    <div>
        
        <div>
            {session.status !== "authenticated" && <button className='m-2 p-2 bg-blue-100' onClick={()=>signIn()}>Sign in with Google</button>}
        </div>
        <div>
             {session.status === "authenticated" && <button className='m-2 p-2 bg-blue-100' onClick={()=>signOut()}>logout</button>}
        </div>
    </div>
  )
}

export default Googlesignin