
import { Outlet } from 'react-router-dom'

export default function Layout() {
    return (
        <>
            <header className=' bg-slate-800'>
                <div className=' max-w-6xl mx-auto py-10'>
                    <h1 className='text-4xl font-extrabold text-white'>
                        Administrador de productos
                    </h1>
                </div>
            </header>
            <main className='mt-10 mx-auto max-w-6xl p-10 bg-white shadow'>
            <Outlet />
            </main>
        </>
    )
}
