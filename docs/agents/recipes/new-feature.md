# Recipe: new feature

1. **Table**: add it to `packages/db/src/schema.ts` with a `userId` column referencing `user.id` if rows belong to a user.
   Then `bun run db:generate`, read the SQL, `bun run db:migrate`.
2. **Router**: create `packages/api/src/router/<f>.ts` and mount it in `packages/api/src/root.ts`:
   ```ts
   export const invoiceRouter = createTRPCRouter({
     byId: protectedProcedure.input(z.object({ id: z.uuid() })).query(({ ctx, input }) =>
       ctx.db.query.invoice.findFirst({
         where: and(eq(invoice.id, input.id), eq(invoice.userId, ctx.session.user.id)),
       }),
     ),
   });
   ```
   Bound every list with a `limit`.
3. **Web**: `apps/web/src/features/<f>/`. Hooks wrap `useQuery(useTRPC().<f>.byId.queryOptions({ id }))`, components render.
   Prefetch in the page as in `apps/web/src/app/[locale]/(app)/page.tsx`.
4. **Mobile**: `apps/mobile/src/features/<f>/`, same shape, with `trpc` from `apps/mobile/src/lib/trpc.ts`.
5. **Mutations**: `onSuccess` invalidates `trpc.<f>.pathFilter()`.
6. **Text**: `docs/agents/recipes/add-translation.md`.

**Protected page (web)**: `if (!(await getSession())) redirect(...)`, with `getSession` from `apps/web/src/server/auth.ts`.
This is for navigation only: `protectedProcedure` is what protects the data.

**Check:** `bun check`, then `bun run build`.
