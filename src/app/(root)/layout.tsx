import React from 'react'
import StreamClientProvider from '@/components/ui/providers/StreamClientProvider'

const Layout = ({children}: {children: React.ReactNode}) => {
  return (
    <StreamClientProvider>
        {children}
    </StreamClientProvider>
  )
}

export default Layout