import { CreateEventForm } from '@/features/create-event'
import { trpc, UpdateEventSchema } from '@/shared/api'
import { useRouter } from 'next/router'
import React from 'react'

export default function EditEvent() {
	const router = useRouter()
	const id = Number(router.query.id)

	const { data, isLoading } = trpc.event.findUnique.useQuery(
		{ id },
		{ enabled: !!id }
	)
	const updateMutation = trpc.event.update.useMutation()

	const handleSubmit = (data: Omit<UpdateEventSchema, 'id'>) => {
		updateMutation.mutate(
			{ id, ...data },
			{
				onSuccess: () => router.push(`/events/${id}`),
			}
		)
	}
	if (isLoading || !data) return <p>Загрузка...</p>

	return (
		<CreateEventForm
			onSubmit={handleSubmit}
			defaultValues={{
				title: data.title,
				description: data.description ?? '',
				date: data.date,
			}}
			submitLabel='Сохранить'
			onCancel={() => router.back()}
		/>
	)
}
