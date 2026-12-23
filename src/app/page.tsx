import Image from "next/image";
import { about, education, experience, hiddenRepos, profile, projects } from "@/content";

type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  fork: boolean;
};

async function recentRepos(): Promise<Repo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${profile.githubUser}/repos?sort=pushed&per_page=20`,
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) return [];
    const repos: Repo[] = await res.json();
    return repos.filter((r) => !r.fork && !hiddenRepos.includes(r.name)).slice(0, 3);
  } catch {
    return [];
  }
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-16 mb-5 font-bold">
      <span className="text-muted">## </span>
      {children}
    </h2>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="pl-[2ch] -indent-[2ch]">
      <span className="text-muted">- </span>
      {children}
    </li>
  );
}

function Row({ left, right }: { left: React.ReactNode; right: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
      <span>{left}</span>
      <span className="text-sm text-muted">{right}</span>
    </div>
  );
}

export default async function Home() {
  const repos = await recentRepos();

  return (
    <main className="mx-auto max-w-2xl px-6 py-20 sm:py-28">
      <header>
        <Image
          src="/aidan.JPG"
          alt="Aidan Clark"
          width={64}
          height={64}
          priority
          className="h-16 w-16 rounded-full object-cover"
        />
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
          <span className="text-muted">#</span> {profile.name}
        </h1>
        <p className="mt-2 text-muted">{profile.tagline}</p>
        <nav className="mt-5 flex flex-wrap gap-x-5">
          <a href={profile.github}>github</a>
          <a href={`mailto:${profile.email}`}>email</a>
          <a href={profile.resume} target="_blank" rel="noreferrer">
            resume
          </a>
        </nav>
      </header>

      <H2>about</H2>
      <div className="space-y-4">
        {about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <H2>projects</H2>
      <ul className="space-y-7">
        {projects.map((p) => (
          <li key={p.name}>
            <Row
              left={
                <>
                  {p.href ? (
                    <a href={p.href} className="font-bold">
                      {p.name}
                    </a>
                  ) : (
                    <b>{p.name}</b>
                  )}
                  {p.wip && <span className="text-muted"> (wip)</span>}
                </>
              }
              right={p.stack}
            />
            <p className="mt-1 text-soft">{p.description}</p>
          </li>
        ))}
      </ul>

      {repos.length > 0 && (
        <>
          <p className="mt-8 text-muted">recently pushed:</p>
          <ul className="mt-1">
            {repos.map((r) => (
              <Bullet key={r.name}>
                <a href={r.html_url}>{r.name}</a>
                {r.description && <span className="text-muted"> · {r.description}</span>}
              </Bullet>
            ))}
          </ul>
        </>
      )}

      <H2>experience</H2>
      <ul className="space-y-7">
        {experience.map((j) => (
          <li key={j.role + j.company}>
            <Row
              left={
                <>
                  <b>{j.role}</b> <span className="text-muted">@ {j.company}</span>
                </>
              }
              right={j.dates}
            />
            <ul className="mt-1 text-soft">
              {j.notes.map((n) => (
                <Bullet key={n}>{n}</Bullet>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <H2>education</H2>
      <Row
        left={
          <>
            <b>{education.degree}</b> <span className="text-muted">@ {education.school}</span>
          </>
        }
        right={education.dates}
      />
      <ul className="mt-1 text-soft">
        <Bullet>{education.notes}</Bullet>
      </ul>

      <hr className="mt-20 mb-6 border-rule" />
      <footer className="text-sm text-muted">
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </footer>
    </main>
  );
}
