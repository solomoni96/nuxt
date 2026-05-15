import { eq } from "drizzle-orm";
import db from "~/lib/db";
import { tasks, IdParamSchema } from "~/lib/db/schema";

export default defineEventHandler(async (event) => {
	const result = await getValidatedRouterParams(event, IdParamSchema.safeParse);
	if (!result.success) {
		return sendError(event, createError({
			statusCode: 422,
			statusMessage: "Invalid ID",
		}));
	}

	const task = await db.query.tasks.findFirst({
		where: eq(tasks.id, result.data.id),
	});

	if (!task) {
		return sendError(event, createError({
			statusCode: 404,
			statusMessage: "Task not found",
		}));
	}

	return task;
});
