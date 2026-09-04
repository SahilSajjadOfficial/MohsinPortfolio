import { motion } from "framer-motion";
import {
  brandCollabs,
  clientWork,
  socialWork,
  universityClubs,
} from "../../data/portfolioSectionsData";
import { fadeUp, motionEase, revealViewport, stagger } from "../../lib/motion";
import SectionHeading from "../ui/SectionHeading";

const cardClassName =
  "surface group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] p-6 transition-colors hover:border-amber-200/25 sm:p-7";

function CardLink({ href, label, context }) {
  return (
    <a
      href={href}
      aria-label={`${label}: ${context}`}
      className="mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-stone-300 transition hover:border-amber-200/40 hover:bg-amber-200/[0.07] hover:text-amber-100 focus-visible:outline-2"
    >
      {label}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

function MetaItem({ label, children }) {
  return (
    <div>
      <dt className="font-mono text-[8px] uppercase tracking-[0.18em] text-stone-600">
        {label}
      </dt>
      <dd className="mt-1 text-xs leading-6 text-stone-400">{children}</dd>
    </div>
  );
}

function SectionShell({ id, eyebrow, title, description, items, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-white/10 py-24 sm:py-32">
      <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading headingId={`${id}-title`} eyebrow={eyebrow} title={title} description={description} />
          <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.18em] text-stone-600">
            {String(items.length).padStart(2, "0")} selected entries
          </p>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((item, index) => children(item, index))}
        </motion.div>
      </div>
    </section>
  );
}

function MotionCard({ children, ...props }) {
  return (
    <motion.article
      variants={fadeUp}
      transition={{ duration: 0.6, ease: motionEase }}
      whileHover={{ y: -5 }}
      className={cardClassName}
      {...props}
    >
      {children}
      <span
        className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-amber-200/60 transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />
    </motion.article>
  );
}

export default function PortfolioSections() {
  return (
    <>
      <SectionShell
        id="brand-collabs"
        eyebrow="Brand collabs"
        title="Partnerships shaped for the scroll."
        description="Campaign content and sponsored features built around each brand’s voice, product, and audience."
        items={brandCollabs}
      >
        {(brand, index) => (
          <MotionCard key={brand.id}>
            <div className="flex items-start justify-between gap-4">
              <span className="grid h-10 w-10 place-items-center rounded-full border border-amber-200/20 bg-amber-200/[0.05] font-mono text-[10px] text-amber-200">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[8px] uppercase tracking-wider text-stone-500">
                Partnership
              </span>
            </div>
            <h3 className="mt-8 text-xl font-medium tracking-tight text-stone-100 transition-colors group-hover:text-amber-100">
              {brand.brandName}
            </h3>
            <p className="mt-2 text-xs leading-5 text-[#8bd9d4]">{brand.campaignTitle}</p>
            <p className="mb-8 mt-5 text-xs leading-6 text-stone-400">{brand.description}</p>
            <CardLink href={brand.media.href} label={brand.media.label} context={brand.brandName} />
          </MotionCard>
        )}
      </SectionShell>

      <SectionShell
        id="client-work"
        eyebrow="Client work"
        title="Visual stories made for real audiences."
        description="Selected freelance and contract work spanning photography campaigns, brand films, and platform-ready edits."
        items={clientWork}
      >
        {(project, index) => (
          <MotionCard key={project.id}>
            <span className="font-mono text-[10px] tracking-[0.2em] text-stone-600">
              PROJECT {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-6 text-xl font-medium leading-7 tracking-tight text-stone-100 transition-colors group-hover:text-amber-100">
              {project.title}
            </h3>
            <dl className="mt-6 space-y-5">
              <MetaItem label="Role">{project.role}</MetaItem>
              <MetaItem label="Summary">{project.summary}</MetaItem>
            </dl>
            <ul aria-label={`Technologies used for ${project.title}`} className="my-7 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-white/10 bg-white/[0.025] px-2.5 py-1 font-mono text-[8px] uppercase tracking-wider text-stone-500">
                  {tag}
                </li>
              ))}
            </ul>
            <CardLink href={project.link.href} label={project.link.label} context={project.title} />
          </MotionCard>
        )}
      </SectionShell>

      <SectionShell
        id="social-work"
        eyebrow="Social work"
        title="Time and craft put toward community."
        description="Volunteer initiatives focused on practical access, civic responsibility, and public awareness."
        items={socialWork}
      >
        {(initiative, index) => (
          <MotionCard key={initiative.id}>
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] tracking-[0.2em] text-stone-600">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#8bd9d4] shadow-[0_0_12px_rgba(139,217,212,0.45)]" aria-hidden="true" />
            </div>
            <h3 className="mt-7 text-xl font-medium tracking-tight text-stone-100 transition-colors group-hover:text-amber-100">
              {initiative.organizationName}
            </h3>
            <dl className="mt-7 space-y-5">
              <MetaItem label="Role / involvement">{initiative.involvement}</MetaItem>
              <MetaItem label="Timeline">{initiative.timeline}</MetaItem>
              <MetaItem label="Impact">{initiative.impactSummary}</MetaItem>
            </dl>
          </MotionCard>
        )}
      </SectionShell>

      <SectionShell
        id="university-club"
        eyebrow="University club"
        title="Leadership beyond the classroom."
        description="Academic and creative society roles centered on peer learning, events, and campus culture."
        items={universityClubs}
      >
        {(club, index) => (
          <MotionCard key={club.id}>
            <div className="absolute right-5 top-4 display-type text-5xl text-white/[0.035]" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </div>
            <p className="eyebrow">{club.tenure}</p>
            <h3 className="mt-7 text-xl font-medium leading-7 tracking-tight text-stone-100 transition-colors group-hover:text-amber-100">
              {club.name}
            </h3>
            <dl className="mt-7 space-y-5">
              <MetaItem label="Role">{club.role}</MetaItem>
              <MetaItem label="Highlights">{club.highlights}</MetaItem>
            </dl>
          </MotionCard>
        )}
      </SectionShell>
    </>
  );
}
