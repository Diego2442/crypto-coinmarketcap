import React from 'react'
import MainNav from '../components/cryptos/MainNav'

export default function Mainlayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
  return (
    <>
        <MainNav/>
        <main className="lg:flex lg:h-screen lg:overflow-y-hidden">
          <div className="md:flex-1 md:h-screen md:overflow-y-scroll pt-10 pb-10">
              {children}
          </div> 
      </main>
    </>
  )
}
