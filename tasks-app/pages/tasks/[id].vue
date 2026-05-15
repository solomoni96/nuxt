<script lang="ts" setup>
import type { FetchError } from "ofetch";

const route = useRoute();
const loading = ref(false);
const errorMessage = ref("");

const { data: task, error, status } = await useFetch(`/api/tasks/${route.params.id}`, {
	lazy: true,
});

async function onSubmit(event: Event) {
	const formData = new FormData(event.target as HTMLFormElement);

	try {
		loading.value = true;

		const input = {
			title: formData.get("title"),
			description: formData.get("description"),
			done: formData.get("done") === "on",
		};

		const result = await $fetch(`/api/tasks/${route.params.id}`, {
			method: "PUT",
			body: input,
		});

		task.value = result;
	}
	catch (e) {
		const error = e as FetchError;
		errorMessage.value = error.statusMessage || "An error occurred while updating the task.";
	}
	finally {
		loading.value = false;
	}
}

async function deleteTask() {
	const responseElement = document.getElementById("dialog-response") as HTMLElement;
	const dialogContentElement = document.getElementById("dialog-content") as HTMLElement;

	try {
		loading.value = true;

		await $fetch(`/api/tasks/${route.params.id}`, {
			method: "DELETE",
		});

		dialogContentElement.hidden = true;
		responseElement.hidden = false;
		responseElement.textContent = "Task deleted successfully! Redirecting to task list...";

		setTimeout(() => {
			navigateTo("/");
		}, 1000);
	}
	catch (e) {
		const error = e as FetchError;
		errorMessage.value = error.statusMessage || "An error occurred while deleting the task.";
	}
	finally {
		loading.value = false;
	}
}

function confirmDeletion() {
	const dialog = document.getElementById("delete-confirmation") as HTMLDialogElement;
	dialog.show();
}

function closeDialog() {
	const dialog = document.getElementById("delete-confirmation") as HTMLDialogElement;
	dialog.close();
}
</script>

<template>
	<div>
		<h1>Task Details</h1>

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

		<div v-else-if="task">
			<article class="task-list-item">
				<span>{{ task.title }}</span>

				<span
					v-if="task.done"
					aria-label="Task is done"
				>
					✅
				</span>

				<span
					v-else
					aria-label="Task is not done"
				>
					❌
				</span>
			</article>

			<article
				v-if="task.description"
			>
				Description: {{ task.description }}
			</article>

			<form @submit.prevent="onSubmit">
				<h2>Edit task</h2>

				<fieldset>
					<div>
						<label for="done">Mark as Done?
							<input
								id="done"
								type="checkbox"
								name="done"
								:checked="task.done"
								role="switch"
							>
						</label>
					</div>
					<div>
						<label for="title">
							Title
							<input
								id="title"
								name="title"
								placeholder="New title"
								autocomplete="off"
								:value="task.title"
							>
						</label>
					</div>

					<div>
						<label for="description">Description</label>
						<textarea
							id="description"
							name="description"
							placeholder="New description"
							autocomplete="off"
							:value="task.description"
						/>
					</div>
				</fieldset>

				<div class="button-container">
					<button :disabled="loading">
						{{ loading ? "Updating..." : "Update" }}
					</button>
				</div>
			</form>

			<div
				class="button-container mt-md"
				role="group"
				@click="confirmDeletion"
			>
				<button
					:disabled="loading"
					role="button"
					class="outline contrast"
				>
					Delete
				</button>
			</div>

			<dialog id="delete-confirmation">
				<article>
					<h2>Delete Task - {{ task.title }}?</h2>

					<div id="dialog-content">
						<p>Are you sure you want to delete this task? This action cannot be undone. Please confirm if you want to proceed with deleting this task!</p>
					</div>

					<div
						id="dialog-response"
						hidden
					/>

					<footer class="button-container">
						<button
							class="secondary"
							@click="closeDialog"
						>
							Cancel
						</button>

						<button
							:disabled="loading"
							@click="deleteTask"
						>
							{{ loading ? "Deleting..." : "Delete" }}
						</button>
					</footer>
				</article>
			</dialog>
		</div>
	</div>
</template>
