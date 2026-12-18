import { useLayoutEffect, useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiArrowUpRight, FiMail } from 'react-icons/fi'
import { experience, community, courses, projects } from '../data/workData'
import { blogPosts } from '../content/blog'
import './portfolio.css'

const email = '18sebvargas@gmail.com'

function Roles({items}: {items: typeof experience}) {
  return items.map(({company, role, date, description}) =>
    <details key={company+date} className="role">
      <summary>
        <strong>{company}</strong><span>{role}</span><small>{date.replace(' - ', ' – ')}</small>
      </summary>
      <p>{description}</p>
    </details>)
}

export default function Portfolio() {
  const [all,setAll] = useState(false)
  useLayoutEffect(() => {
    const anchor = window.location.hash.slice(1)
    document.getElementById(anchor === "work" ? "experience" : anchor)?.scrollIntoView({behavior: "instant"})
  }, [])
  return <main className="wrap portfolio">
    <section className="intro">
      <div>
        <h1>Sebastian<br/>Vargas</h1>
        <div className="social">
          <a href={'mailto:'+email}><FiMail/>Email</a>
          <a href="https://github.com/Sentientnapkin"><FaGithub/>GitHub</a>
          <a href="https://www.linkedin.com/in/sebastianvargas18"><FaLinkedin/>LinkedIn</a>
        </div>
      </div>
      <section className="education" aria-label="Education">
        <h2>UC Berkeley</h2>
        <p>B.S. Electrical Engineering &amp; Computer Science</p>
        <small>Expected May 2028 · GPA 4.00/4.00</small>
        <details>
          <summary>Coursework</summary>
          {courses.map(({code,name,link}) =>
            <a key={code} href={link}><span>{code}</span>{name}</a>)}
        </details>
        <details>
          <summary>Clubs &amp; honors</summary>
          <a href="https://www.upsyncberkeley.com/"><span>VP of Projects</span>UpSync Consulting</a>
          <a href="https://hes.studentorg.berkeley.edu/"><span>Member</span>Hispanic Engineers and Scientists</a>
          <p>Eta Kappa Nu (HKN) · Dean’s List · Honors to Date</p>
        </details>
      </section>
    </section>
    <section id="experience">
      <h2>Experience</h2>
      <Roles items={experience}/>
      <details className="community"><summary>Leadership &amp; teaching</summary><Roles items={community}/></details>
    </section>
    <section id="projects">
      <h2>Projects</h2>
      <div className="projects">
        {projects.slice(0,all ? projects.length : 6).map(({id,title,description,links,date,course}) =>
          <article key={id}>
            <small>{ course ? course+' · ' : ''}{date}</small>
            <h3>{title}</h3>
            <p>{description}</p>
            <div>
              {links?.live && <a href={links.live}>{links.live.endsWith('.pdf') ? 'Report (PDF)' : links.live.startsWith('/blog') ? 'Read post' : 'View project'} <FiArrowUpRight/></a>}
              {links?.github && <a href={links.github}>Code <FiArrowUpRight/></a>}
            </div>
          </article>)}
      </div>
      <button className="more" aria-expanded={all} onClick={()=>setAll(!all)}>{all?'− Show fewer projects':'+ More projects'}</button>
    </section>
    <section id="blog">
      <h2>Writing</h2>
      {blogPosts.map(post=><a className="post" href={'/blog/'+post.slug} key={post.slug}>
        <span>{post.title}</span><small>{post.date}</small><FiArrowUpRight/>
      </a>)}
    </section>
    <footer id="contact"><a href={'mailto:'+email}>{email}</a><a href="#home">Top ↑</a></footer>
  </main>
}
