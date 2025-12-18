import Navbar from '@/components/Navbar'
import Section from '@/components/Section'
import ExperienceCard from '@/components/ExperienceCard'
import SkillBadge from '@/components/SkillBadge'
import ContactForm from '@/components/ContactForm'

export default function Page() {
  return (
    <>
      <Navbar />

      {/* HOME */}
      <Section id="home">
        <div className="space-y-6">
          <h1 className="text-6xl font-bold leading-tight">
            Hi, I'm <span className="text-sky-400">Noah Manono</span>
          </h1>

          <p className="text-xl text-slate-300 max-w-2xl">
            Electronics & IT engineering student, curious about modern
            technologies and passionate about building clean, efficient
            web experiences.
          </p>
        </div>
      </Section>

      {/* ABOUT ME */}
      <Section id="about me" title="About Me">
        <div className="max-w-3xl space-y-4 text-slate-300">
          <p>
            I'm 21 years old, born and raised in Brussels (Belgium).
            I’m passionate about technology, music and sports.
          </p>

          <p>
            In my free time, I enjoy playing the guitar to explore new
            musical styles, and I’m also an avid football fan,
            supporting FC Barcelona.
          </p>
        </div>
      </Section>

      {/* EXPERIENCE */}
      <Section id="experience" title="Experience">
        <div className="grid gap-6">
          <ExperienceCard title="Quarto AI Project" place="ECAM">
            Developed an AI capable of playing Quarto using a Minimax
            algorithm in a networked environment.
          </ExperienceCard>

          <ExperienceCard title="Minesweeper" place="ECAM">
            Developed a complete Minesweeper game in Python.
          </ExperienceCard>

          <ExperienceCard title="Personal Website" place="Self-Initiated">
            Designed and developed my personal portfolio using Next.js
            and Tailwind CSS to showcase my projects and skills.
          </ExperienceCard>
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" title="Skills">
        <div className="grid md:grid-cols-3 gap-8">

          {/* Frontend */}
          <div className="bg-slate-800/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-4 text-sky-400">
              Frontend
            </h3>
            <div className="flex flex-wrap gap-3">
              {['Next.js', 'React', 'TypeScript', 'Tailwind CSS'].map(skill => (
                <SkillBadge key={skill} name={skill} />
              ))}
            </div>
          </div>

          {/* Backend / Tools */}
          <div className="bg-slate-800/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-4 text-sky-400">
              Tools & Backend
            </h3>
            <div className="flex flex-wrap gap-3">
              {['Git', 'SQL', 'Python'].map(skill => (
                <SkillBadge key={skill} name={skill} />
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="bg-slate-800/60 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-4 text-sky-400">
              Soft Skills & Languages
            </h3>
            <div className="flex flex-wrap gap-3">
              {['Teamwork', 'Communication', 'English', 'French'].map(skill => (
                <SkillBadge key={skill} name={skill} />
              ))}
            </div>
          </div>

        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" title="Contact">
        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* Infos */}
          <div className="text-slate-300 space-y-4">
            <p>
              Interested in working together or have a question?
              Feel free to reach out.
            </p>

            <p>
              <span className="font-medium">LinkedIn:</span>
              <a
                className="text-sky-400 ml-2 underline"
                href="https://www.linkedin.com/in/noah-joseph-manono-9b5aa720b/"
                target="_blank"
              >
                View profile
              </a>
            </p>

            <p>
              <span className="font-medium">Email:</span>
              <a
                className="text-sky-400 ml-2 underline"
                href="mailto:noahmanono24@gmail.com"
              >
                noahmanono24@gmail.com
              </a>
            </p>
          </div>

          {/* Form */}
          <div className="bg-slate-800/60 p-8 rounded-xl">
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  )
}