import { eq } from "drizzle-orm";
import db from "~/lib/db";
import { tasks, IdParamSchema } from "~/lib/db/schema";

export default defineEventHandler(async (event) => {
	await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay

	const params = await getValidatedRouterParams(event, IdParamSchema.safeParse);
	if (!params.success) {
		return sendError(event, createError({
			statusCode: 422,
			statusMessage: "Invalid ID",
		}));
	}

	const task = await db.query.tasks.findFirst({
		where: eq(tasks.id, params.data.id),
	});

	if (!task) {
		return sendError(event, createError({
			statusCode: 404,
			statusMessage: "Task not found",
		}));
	}

	await db.delete(tasks)
		.where(eq(tasks.id, params.data.id));

	return { message: "Task deleted successfully" };
});
