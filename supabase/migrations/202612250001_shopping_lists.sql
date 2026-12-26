-- Account-owned shopping lists. Guest lists continue to live in the browser.
create table public.shopping_items (
  user_id uuid not null references auth.users(id) on delete cascade,
  list_type text not null check (list_type in ('cart', 'wishlist')),
  product_id text not null check (length(product_id) between 1 and 100),
  quantity integer not null default 1 check (quantity between 1 and 99),
  primary key (user_id, list_type, product_id),
  check (list_type <> 'wishlist' or quantity = 1)
);

alter table public.shopping_items enable row level security;
revoke all on public.shopping_items from anon, authenticated;
grant select, insert, update, delete on public.shopping_items to authenticated;
create policy "Users read their own shopping items" on public.shopping_items for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users add their own shopping items" on public.shopping_items for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users change their own shopping items" on public.shopping_items for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Users remove their own shopping items" on public.shopping_items for delete to authenticated using ((select auth.uid()) = user_id);
