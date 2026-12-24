import { Link } from 'react-router-dom';
import { H1, H2, P, Small } from '@/client/shared';
import { useTodos } from '@/client/features/todo/hooks/useTodos';

type CompletionRecord = {
  by: string;
  isCompleted?: boolean;
  completed?: boolean;
};

function isCompletionMarked(record: CompletionRecord): boolean {
  return record.isCompleted === true || record.completed === true;
}

function getTodoCompletedStatus(complete: CompletionRecord[]): boolean {
  return complete.some((record) => isCompletionMarked(record));
}

type StatCardProps = {
  title: string;
  value: string;
  helperText: string;
};

function StatCard({ title, value, helperText }: StatCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-vscode-border dark:bg-vscode-bg">
      <Small className="uppercase tracking-wider font-semibold text-slate-500 dark:text-vscode-text-secondary">
        {title}
      </Small>
      <P className="mt-2 text-3xl font-bold text-slate-900 dark:text-vscode-text">
        {value}
      </P>
      <Small className="mt-2 block">{helperText}</Small>
    </article>
  );
}

export function OverView() {
  const { todos, isLoading, error } = useTodos({ pageSize: 200 });

  const completedChores = todos.filter((todo) =>
    getTodoCompletedStatus(todo.complete),
  ).length;
  const uncompletedChores = todos.length - completedChores;

  const connectedPeopleSet = new Set(
    todos.flatMap((todo) =>
      todo.complete
        .map((record) => record.by?.trim())
        .filter((name) => Boolean(name)),
    ),
  );
  const connectedPeopleCount = connectedPeopleSet.size;

  const hasPendingInviteData = false;
  const pendingInvitesText = hasPendingInviteData ? '0' : 'Not available';

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 md:px-8">
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-900 px-6 py-10 text-white shadow-md">
        <Small className="font-semibold uppercase tracking-[0.18em] text-slate-200">
          Authenticated overview
        </Small>
        <H1 className="mt-3 text-white">Welcome back to ChoreMate</H1>
        <P className="mt-3 max-w-2xl text-slate-100">
          Keep track of completed chores, unfinished work, connected
          collaborators, and invite activity in one place.
        </P>
      </div>

      <section className="mt-8">
        <H2 className="text-slate-900 dark:text-vscode-text">
          Activity snapshot
        </H2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Completed chores"
            value={completedChores.toString()}
            helperText="Chores marked done by you or collaborators."
          />
          <StatCard
            title="Uncompleted chores"
            value={uncompletedChores.toString()}
            helperText="Chores still waiting to be finished."
          />
          <StatCard
            title="Connected people"
            value={connectedPeopleCount.toString()}
            helperText="Unique collaborators detected from completion history."
          />
          <StatCard
            title="Pending invites"
            value={pendingInvitesText}
            helperText="Invite list endpoint still needs to be added."
          />
        </div>
      </section>

      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-vscode-border dark:bg-vscode-bg">
        <H2 className="text-slate-900 dark:text-vscode-text">Status</H2>
        {isLoading ? (
          <P className="mt-2 text-slate-600 dark:text-vscode-text-secondary">
            Loading your chore statistics...
          </P>
        ) : null}
        {!isLoading && error ? (
          <P className="mt-2 text-red-500">
            We could not load your chores right now. Please try again.
          </P>
        ) : null}
        {!isLoading && !error ? (
          <P className="mt-2 text-slate-600 dark:text-vscode-text-secondary">
            Showing data from your todo records.
          </P>
        ) : null}
      </section>

      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-vscode-border dark:bg-vscode-bg">
        <H2 className="text-slate-900 dark:text-vscode-text">Next steps</H2>
        <P className="mt-2 text-slate-600 dark:text-vscode-text-secondary">
          Add invite and chore list API reads to turn the pending invites and
          connected people cards into complete account-level metrics.
        </P>
        <Link
          to="/overview"
          className="mt-4 inline-flex text-sm font-semibold text-vscode-blue hover:opacity-90"
        >
          Refresh overview
        </Link>
      </section>
    </div>
  );
}
