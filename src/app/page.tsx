import {  SignInButton, UserButton } from '@clerk/nextjs' 
import { Button } from '@/components/ui/button'

export default async function Home() {
  return (
    <div className = "m-10">
      <SignInButton>
        <Button>Sign In</Button>
      </SignInButton>
      <UserButton />
      
    </div>
  )
}
