import { eq } from "drizzle-orm";
import db from "~/lib/db";
import { IdParamSchema, UpdateTasksSchema, tasks } from "~/lib/db/schema";

export default defineEventHandler(async (event) => {
	const params = await getValidatedRouterParams(event, IdParamSchema.safeParse);
	if (!params.success) {
		return sendError(event, createError({
			statusCode: 422,
			statusMessage: "Invalid task",
		}));
	}

	const body = await readValidatedBody(event, UpdateTasksSchema.safeParse);
	if (!body.success) {
		return sendError(event, createError({
			statusCode: 422,
			statusMessage: "Invalid task",
		}));
	}

	const [updated] = await db.update(tasks)
		.set(body.data)
		.where(eq(tasks.id, params.data.id))
		.returning();

	if (!updated) {
		return sendError(event, createError({
			statusCode: 404,
			statusMessage: "Task not found",
		}));
	}

	return updated;
});
