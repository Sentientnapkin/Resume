import resume from '../assets/Resume.pdf'
import { FiArrowUpRight } from 'react-icons/fi'

export default function Navbar() {
  return <header className="site-header wrap">
    <a className="signature" href="/#home" aria-label="Sebastian Vargas home">sv<span>_</span></a>
    <nav aria-label="Main">
      <a href="/#experience">Experience</a>
      <a href="/#projects">Projects</a>
      <a href="/#blog">Writing</a>
      <a href={resume} target="_blank" rel="noreferrer">Resume <FiArrowUpRight /></a>
    </nav>
  </header>
}
