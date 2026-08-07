import { notFound } from "next/navigation";
import Link from "next/link";
import { stateProfiles } from "../../state-data";

export default async function StatePage({params}:{params:Promise<{state:string}>}){
  const {state}=await params;
  const profile=stateProfiles[state.toUpperCase()];
  if(!profile)notFound();
  const meetingQuery=encodeURIComponent(`${profile.name} school board meeting calendar book challenge`);
  return <main className="state-page">
    <header className="state-nav"><Link href="/">← Off the Shelf</Link><Link href="/#map">All states</Link><Link href="/#tools">Action desk</Link></header>
    <section className="state-hero"><p>STATE PROFILE / {profile.abbr}</p><h1>{profile.name}</h1><span>Public-school censorship snapshot</span></section>
    <section className="state-profile-grid"><article className="state-number-card"><span>DOCUMENTED BAN INSTANCES</span><strong>{profile.count?.toLocaleString()||"—"}</strong><p>{profile.districts?`${profile.districts} reporting school districts in the current dataset`:"No district count is included in the current prototype dataset"}</p></article><article className="state-analysis"><span>WHAT THE DATA SAYS</span><h2>A snapshot,<br/>not the whole story.</h2><p>{profile.note}</p><p>Many challenges are never reported. Counts can include temporary removals during review and should always be read alongside the source methodology.</p><a href="https://pen.org/book-bans/" target="_blank" rel="noreferrer">Read PEN America’s methodology ↗</a></article></section>
    <section className="state-next"><p>ACT IN {profile.name.toUpperCase()}</p><h2>Bring the question<br/>into the room.</h2><div className="state-actions"><a href={`https://www.google.com/search?q=${meetingQuery}`} target="_blank" rel="noreferrer"><span>01</span><b>Find local meeting calendars</b><small>Search school-board schedules and verify the official agenda.</small></a><a href="https://www.usa.gov/elected-officials/" target="_blank" rel="noreferrer"><span>02</span><b>Find state and local officials</b><small>Use the official USAGov representative directory.</small></a><Link href="/#tools"><span>03</span><b>Generate a letter or report</b><small>Open the Off the Shelf action desk.</small></Link></div></section>
    <section className="state-source"><p>Current snapshot figures use PEN America’s 2024–25 Index of School Book Bans. This profile is educational and is not a complete legal or historical record.</p><Link href="/#map">← Return to the national map</Link></section>
  </main>
}
