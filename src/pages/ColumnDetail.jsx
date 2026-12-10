import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import SEO, { SITE_NAME, SITE_URL } from '../components/SEO';
import { FinalCta, fadeInUp } from '../components/common/ui.jsx';
import { postsApi } from '../lib/api.js';
import { wrapTables } from '../../shared/wrapTables.js';

function fmtDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

// Read server-prerendered post data (injected into the HTML shell) for an
// instant first paint, but only when it matches this slug. Consumed once.
function readInjected(slug) {
  if (typeof window === 'undefined' || !window.__POST__) return null;
  const injected = window.__POST__;
  delete window.__POST__;
  return injected && injected.slug === slug ? injected : null;
}

const ColumnDetail = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(() => readInjected(slug));
  const [status, setStatus] = useState(post ? 'ok' : 'loading'); // loading | ok | notfound

  useEffect(() => {
    let alive = true;
    // Always hit the API: it increments the view count and refreshes the data.
    postsApi
      .get(slug)
      .then((p) => {
        if (!alive) return;
        setPost(p);
        setStatus('ok');
      })
      .catch((err) => {
        if (!alive) return;
        if (err.status === 404 && !post) setStatus('notfound');
        else if (!post) setStatus('notfound');
        // If we already have injected data, keep showing it on transient errors.
      });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  if (status === 'loading') {
    return (
      <div className="bg-bg-primary min-h-[60vh] grid place-items-center text-text-secondary">
        불러오는 중…
      </div>
    );
  }

  if (status === 'notfound') {
    return (
      <div className="bg-bg-primary min-h-[60vh] grid place-items-center px-6 text-center">
        <div>
          <p className="mb-4 text-2xl font-bold text-text-primary">글을 찾을 수 없습니다</p>
          <Link to="/column" className="font-semibold text-accent-primary hover:underline">
            ← 칼럼 목록으로
          </Link>
        </div>
      </div>
    );
  }

  const path = `/column/${encodeURIComponent(post.slug)}`;
  const url = `${SITE_URL}${path}`;
  const imageUrl = post.thumbnailUrl
    ? post.thumbnailUrl.startsWith('http')
      ? post.thumbnailUrl
      : `${SITE_URL}${post.thumbnailUrl}`
    : `${SITE_URL}/og-image.png`;

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt || undefined,
    image: [imageUrl],
    datePublished: post.publishedAt || post.createdAt,
    dateModified: post.updatedAt || post.publishedAt || post.createdAt,
    author: { '@type': 'Organization', name: SITE_NAME },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/brand/favicon.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };

  return (
    <div className="bg-bg-primary">
      <SEO
        title={post.title}
        description={post.excerpt || post.title}
        path={path}
        image={imageUrl}
        type="article"
      />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(articleLd)}</script>
      </Helmet>

      <article className="mx-auto max-w-[calc(760px+48px)] px-6 pb-[clamp(48px,6vw,80px)] pt-[calc(76px+clamp(40px,6vw,80px))] max-md:px-5">
        <motion.div variants={fadeInUp} initial="hidden" animate="visible">
          <Link
            to="/column"
            className="-ml-2 mb-8 inline-flex h-9 items-center gap-1.5 rounded-[10px] px-2 text-[14px] font-semibold text-text-muted transition-colors hover:bg-bg-soft hover:text-text-primary"
          >
            <ArrowLeft size={16} /> 칼럼 목록
          </Link>

          <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-text-muted">
            {post.category && (
              <span className="eyebrow min-h-[28px] px-3 py-1 text-[12px] normal-case tracking-normal">
                {post.category}
              </span>
            )}
            {post.publishedAt && <time dateTime={post.publishedAt} className="tabular-nums">{fmtDate(post.publishedAt)}</time>}
            <span className="tabular-nums">· 조회 {post.viewCount}</span>
          </div>

          <h1 className="mb-10 border-b border-text-primary pb-8 text-[clamp(28px,3.4vw,42px)] font-extrabold leading-[1.25] tracking-[-0.04em] text-text-primary">
            {post.title}
          </h1>

          {post.thumbnailUrl && (
            <img
              src={post.thumbnailUrl}
              alt={post.title}
              className="mb-12 w-full rounded-[20px] object-cover"
            />
          )}

          <div
            className="post-prose"
            dangerouslySetInnerHTML={{ __html: wrapTables(post.content) }}
          />
        </motion.div>
      </article>

      <FinalCta />
    </div>
  );
};

export default ColumnDetail;
