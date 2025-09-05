import { trpc } from '@/shared/api'

type LeaveEventButton = {
	eventId: number
	onSuccess?: () => void
}

export const LeaveEventButton = ({ eventId, onSuccess }: LeaveEventButton) => {
	const { mutate } = trpc.event.leave.useMutation({ onSuccess })

	const handleClick = () => {
		mutate({ id: eventId })
	}

	return (
		<button
			className='h-10 px-6 font-semibold rounded-md bg-red-500 text-white hover:bg-red-600 transition-colors duration-200'
			onClick={handleClick}>
			Покинуть
		</button>
	)
}
