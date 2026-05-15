<script lang="ts" setup>
const { data: tasks, error, status } = await useFetch("/api/tasks", {
	lazy: true,
});
</script>

<template>
	<div>
		<h1>Tasks List</h1>

		<article
			v-if="status === 'pending'"
			aria-busy="true"
			aria-live="polite"
		>
			Loading...
		</article>

		<article
			v-else-if="error"
			class="error"
			role="alert"
		>
			<span>{{ error.statusMessage }}</span>
		</article>

		<div v-else>
			<article
				v-for="task in tasks"
				:key="task.id"
				role="listitem"
				class="task-list-item"
			>
				{{ task.title }}

				<NuxtLink :to="`/tasks/${task.id}`">
					View
				</NuxtLink>
			</article>
		</div>
	</div>
</template>
