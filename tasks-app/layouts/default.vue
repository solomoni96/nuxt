<template>
	<div>
		<AppNavBar />

		<main class="container">
			<slot />
		</main>
	</div>
</template>

<style>
.error {
	color: red;
}
.button-container {
	display: flex;
	justify-content: flex-end;
}
.task-list-item {
	display: flex;
	justify-content: space-between;
	align-items: center;
}
.mt-sm {
	margin-top: 0.5rem;
}
.mt-md {
	margin-top: 1rem;
}
</style>
