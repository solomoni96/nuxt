<script setup lang="ts">
import type { FetchError } from "ofetch";

const errorMessage = ref("");
const loading = ref(false);
const taskName = ref("");

async function onSubmit() {
	errorMessage.value = "";
	if (!taskName.value.trim()) {
		errorMessage.value = "Task name cannot be empty.";
		return;
	}

	try {
		loading.value = true;
		const result = await $fetch("/api/tasks", {
			method: "POST",
			body: {
				title: taskName.value,
			},
		});

		navigateTo("/tasks/" + result.id);
	}
	catch (e) {
		const error = e as FetchError;
		errorMessage.value = error.statusMessage || "An error occurred while creating the task.";
	}
	finally {
		loading.value = false;
	}
}
</script>

<template>
	<div>
		<h1>Create task</h1>

		<article
			v-if="errorMessage"
			class="error"
		>
			{{ errorMessage }}
		</article>

		<form @submit.prevent="onSubmit">
			<div>
				<label for="title">Task</label>
				<input
					id="title"
					v-model="taskName"
				>
			</div>
			<div class="button-container">
				<button :disabled="loading">
					{{ loading ? "Creating..." : "Create" }}
				</button>
			</div>
		</form>
	</div>
</template>
