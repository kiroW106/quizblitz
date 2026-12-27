-- Run once in Supabase > SQL Editor. Adds only what is missing; deletes no data.
alter table public.quizzes add column if not exists status text not null default 'waiting';
alter table public.quizzes add column if not exists current_question_index int not null default 0;
alter table public.quizzes add column if not exists phase text not null default 'read';
alter table public.quizzes add column if not exists phase_start_time timestamptz;
alter table public.quizzes add column if not exists host_id text;
alter table public.quizzes alter column host_id drop not null;

do $$
begin
  if not exists (select 1 from pg_proc where proname = 'increment_score' and pronamespace = 'public'::regnamespace) then
    create function public.increment_score(player_id uuid, amount int)
    returns void language sql as
    'update public.players set score = score + $2 where id = $1';
  end if;
end $$;
