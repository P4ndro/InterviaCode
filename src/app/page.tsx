import { Show, SignInButton, UserButton } from '@clerk/nextjs' 
import { Button } from '@/components/ui/button'

export default async function Home() {
  return (
    <div className = "m-10">
      <Show when="signed-out">
        <SignInButton>
          <Button>Sign In</Button>
        </SignInButton>
      </Show>
      <Show when="signed-in">
        <UserButton />
      </Show>
      
    </div>
  )
}
