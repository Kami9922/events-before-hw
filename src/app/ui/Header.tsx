import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { useState } from 'react'

export const Header = () => {
	const { data: session, status } = useSession()
	const [eventCreating, setEventCreating] = useState()

	return (
		<header className='flex items-center justify-between px-6 py-4 bg-white shadow-md border-b border-gray-200 mb-6'>
			<div>
				<Link
					href='/'
					className='text-2xl font-extrabold text-blue-600 hover:text-blue-800 transition-colors duration-200'>
					Главная страница
				</Link>
			</div>

			<div className='flex items-center gap-6'>
				<Link
					href='/events/create'
					className='px-4 py-2 bg-green-600 text-white rounded-md font-semibold hover:bg-green-700 transition-colors duration-200'>
					Создать событие
				</Link>

				{status === 'authenticated' && session.user ? (
					<div className='flex items-center gap-4 bg-gray-100 px-4 py-2 rounded-full'>
						<span className='text-gray-700 font-medium'>
							{session.user.name || session.user.email}
						</span>
						<button
							onClick={() => signOut({ callbackUrl: '/' })}
							className='px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors duration-200'>
							Выйти
						</button>
					</div>
				) : (
					<Link
						href='/api/auth/signin'
						className='px-4 py-2 bg-green-600 text-white rounded-md font-semibold hover:bg-green-700 transition-colors duration-200'>
						Войти
					</Link>
				)}
			</div>
		</header>
	)
}
