import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { ArticleSections } from '@/components/blog/ArticleBody';
import { Cover } from '@/components/blog/Cover';
import { photography } from '../photography';
import { blogPosts, getPostBySlug, readingMinutes } from '../posts';

interface Props {
  params: { slug: string };
}

const BASE = 'https://www.ndotoni.com';
const WHATSAPP = 'https://wa.me/255790720329?text=Habari%2C%20natafuta%20nyumba%20ya%20kupanga';
const formatDate = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('sw-TZ', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: 'Makala haikupatikana', robots: { index: false } };
  const photo = post.photo === undefined ? undefined : photography[post.photo];
  return {
    title: `${post.title} – Ndotoni Blog`,
    description: post.description,
    keywords: [post.category, 'nyumba Tanzania', 'kupanga nyumba', post.slug.replace(/-/g, ' ')],
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${BASE}/blog/${post.slug}`,
      ...(photo && { images: [{ url: photo.src, alt: photo.alt }] }),
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
    },
    alternates: { canonical: `${BASE}/blog/${post.slug}` },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();
  const index = blogPosts.indexOf(post);
  const photo = post.photo === undefined ? undefined : photography[post.photo];
  const url = `${BASE}/blog/${post.slug}`;
  const minutes = readingMinutes(post);
  const related = [...blogPosts.slice(index + 1), ...blogPosts.slice(0, index)].sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category)).slice(0, 3);
  const schema = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'BlogPosting', headline: post.title, description: post.description, ...(photo && { image: photo.src }),
        datePublished: post.date, dateModified: post.updated || post.date, inLanguage: 'sw',
        author: { '@type': 'Organization', name: 'Ndotoni', url: BASE },
        publisher: { '@type': 'Organization', name: 'Ndotoni', url: BASE },
        mainEntityOfPage: url },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ndotoni', item: BASE },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ] },
      ...(post.faqs.length ? [{ '@type': 'FAQPage', mainEntity: post.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []),
    ],
  };

  return (
    <div className="min-h-screen bg-white pb-20 text-ink-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />

      <header className="mx-auto max-w-6xl px-5 pt-8 sm:px-8 sm:pt-14 lg:px-8">
        <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-500 hover:text-brand-700"><ArrowLeft size={16} aria-hidden="true" /> Blog</Link>
        <div className="mt-4 max-w-[800px]">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">{post.category}</p>
          <h1 className="mt-4 text-balance text-[34px] font-semibold leading-[1.14] tracking-[-0.025em] sm:text-5xl lg:text-[54px]">{post.title}</h1>
          <p className="mt-5 max-w-[65ch] text-lg leading-8 text-ink-600 sm:text-xl">{post.description}</p>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-500">
            <span className="font-semibold text-ink-800">Timu ya Ndotoni</span><span aria-hidden="true">·</span>
            {post.updated && post.updated !== post.date
              ? <span>Imesasishwa <time dateTime={post.updated}>{formatDate(post.updated)}</time></span>
              : <time dateTime={post.date}>{formatDate(post.date)}</time>}
            <span aria-hidden="true">·</span><span>Dakika {minutes} za kusoma</span>
          </p>
        </div>
        {photo && <figure className="mt-10">
          <Cover photo={photo} label={post.category} index={index} priority sizes="(max-width: 1152px) 100vw, 1152px" className="aspect-[16/10] rounded-3xl sm:aspect-[2.2/1]" />
          <figcaption className="mt-2 text-xs text-ink-500">Picha: <Link href={`/property/${photography[post.photo!].id}`} className="underline underline-offset-2 hover:text-brand-700">{photo.alt}</Link></figcaption>
        </figure>}
      </header>

      <div className="mx-auto mt-10 grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,700px)_240px] lg:gap-16 lg:px-8">
        <article lang="sw" className="min-w-0 max-w-[700px]">
          <p className="text-[19px] leading-[1.8] text-ink-900 sm:text-[21px]">{post.intro}</p>

          <section aria-labelledby="kwa-ufupi" className="mt-8 border-l-2 border-brand-600 bg-ink-50 p-5 sm:p-7">
            <h2 id="kwa-ufupi" className="text-sm font-semibold text-brand-800">Kwa ufupi</h2>
            <ul className="mt-4 space-y-3">
              {post.takeaways.map(t => <li key={t} className="flex gap-3 leading-7 text-ink-800"><span aria-hidden="true" className="mt-3 h-1 w-1 flex-none rounded-full bg-brand-600" /><span>{t}</span></li>)}
            </ul>
          </section>

          <details className="mt-8 border-y border-ink-200 py-3 lg:hidden">
            <summary className="cursor-pointer py-2 text-sm font-semibold text-ink-800">Katika makala hii</summary>
            <nav aria-label="Yaliyomo" className="pb-3 pt-2">
              <ol className="space-y-1">{post.sections.map((s, i) => <li key={s.title}><a href={`#sehemu-${i + 1}`} className="block py-2 text-sm leading-6 text-brand-800 underline decoration-brand-200 underline-offset-4">{s.title}</a></li>)}</ol>
            </nav>
          </details>

          <ArticleSections sections={post.sections} />

          {post.faqs.length > 0 && <section aria-labelledby="maswali" className="scroll-mt-28 pt-14" id="maswali-yanayoulizwa">
            <h2 id="maswali" className="mb-5 text-2xl font-bold tracking-tight sm:text-[28px]">Maswali yanayoulizwa mara kwa mara</h2>
            <div className="divide-y divide-ink-100 rounded-3xl bg-white ring-1 ring-ink-100">
              {post.faqs.map(f => <details key={f.q} className="group px-5 py-1 sm:px-6">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">{f.q}<ChevronDown size={18} aria-hidden="true" className="flex-none text-ink-500 transition-transform group-open:rotate-180" /></summary>
                <p className="pb-5 leading-7 text-ink-700">{f.a}</p>
              </details>)}
            </div>
          </section>}

          <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-ink-100 pt-6 text-sm">
            <span className="text-ink-500">Umeona inafaa?</span>
            <a href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${url}`)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center rounded-full bg-white px-4 font-semibold text-ink-800 ring-1 ring-inset ring-ink-100 hover:ring-brand-500">Mtumie rafiki kwa WhatsApp</a>
          </div>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-5">
            <nav aria-label="Katika makala hii" className="rounded-3xl bg-white p-6 ring-1 ring-ink-100">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-ink-500">Katika makala hii</p>
              <ol className="space-y-1 text-sm">
                {post.sections.map((s, i) => <li key={s.title}><a href={`#sehemu-${i + 1}`} className="block rounded-lg px-2 py-1.5 leading-6 text-ink-700 hover:bg-brand-50 hover:text-brand-700">{s.title}</a></li>)}
                {post.faqs.length > 0 && <li><a href="#maswali-yanayoulizwa" className="block rounded-lg px-2 py-1.5 leading-6 text-ink-700 hover:bg-brand-50 hover:text-brand-700">Maswali</a></li>}
              </ol>
            </nav>
            <div className="rounded-3xl bg-brand-900 p-6 text-white">
              <p className="text-lg font-bold leading-snug">Unatafuta nyumba?</p>
              <p className="mt-2 text-sm leading-6 text-brand-100">Tuulize kuhusu upatikanaji na kupanga kutembelea.</p>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-brand-500 px-4 text-sm font-semibold hover:bg-brand-400">Tuandikie WhatsApp</a>
            </div>
          </div>
        </aside>
      </div>

      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 rounded-3xl bg-brand-900 p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Tayari kuanza kutafuta?</h2>
            <p className="mt-2 max-w-lg leading-7 text-brand-100">Linganisha nyumba zinazopatikana sasa, kisha wasiliana nasi kupanga kutembelea.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={post.cta.href} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-500 px-6 font-semibold hover:bg-brand-400">{post.cta.label} <ArrowRight size={18} aria-hidden="true" /></Link>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full px-6 font-semibold ring-1 ring-inset ring-white/40 hover:bg-white/10">WhatsApp</a>
          </div>
        </div>
      </section>

      <section aria-labelledby="makala-zaidi" className="mx-auto mt-16 max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id="makala-zaidi" className="mb-6 text-2xl font-bold tracking-tight">Makala zaidi</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {related.map(r => <Link key={r.slug} href={`/blog/${r.slug}`} className="group">
            <Cover photo={r.photo === undefined ? undefined : photography[r.photo]} label={r.category} index={blogPosts.indexOf(r)} sizes="(max-width: 639px) 100vw, 33vw" className="mb-4 aspect-[16/10]" />
            <p className="text-xs font-semibold text-brand-700">{r.category}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug group-hover:text-brand-700">{r.title}</h3>
          </Link>)}
        </div>
      </section>
    </div>
  );
}
