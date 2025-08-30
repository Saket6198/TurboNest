import { AnimatedThemeToggler } from '@/components/magicui/animated-theme-toggler';
import React, { PropsWithChildren } from 'react'

const AuthLayout = ({children}: PropsWithChildren) => {
  return (
    <div>
        <AnimatedThemeToggler />
        {children}
    </div>
  )
}

export default AuthLayout;