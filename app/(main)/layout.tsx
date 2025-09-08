import React  from 'react'
import Navbar from './_components/navbar'

/**
 * DashboardLayout is a wrapper component that provides consistent styling and layout
 * for dashboard pages. Pass child components as the 'children' prop to render them inside.
 *
 * @param {object} props - Component props
 * @param {React.ReactNode} props.children - The content to display within the layout
 */
function DashboardLayout({children}: {children: React.ReactNode}) {
  return (
    <main>
        <Navbar />
        <div className='p-2 '>
            {children}
        </div>
    </main>
  )
}

export default DashboardLayout