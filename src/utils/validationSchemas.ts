import * as z from "zod";

export const createArticleSchema = z.object({
    title: z.string("It must be string").min(2, "It must be at least two characters ").max(200),
    body: z.string().nonempty("It cannot be empty").min(10)
});