import { notFound } from 'next/navigation';

export const metadata = {
  title: 'Scroll studies · David Barron',
  description: 'Phase A: twenty transition studies, three content formats and three rough animatics.',
  robots: { index: false, follow: false },
};

export default function LabPage({ params, searchParams }) {
  const parts = params.path || [];
  let src = '/lab/index.html';
  if (parts[0] === 'content' && parts.length === 1) src = `/lab/content.html${['A','B','C'].includes(searchParams?.format) ? `?format=${searchParams.format}` : ''}`;
  else if (parts[0] === 'animatics' && parts.length === 1) src = '/lab/animatics.html';
  else if (parts[0] === 'prototype' && /^(it|tb|bp|pa)-[1-5]$/.test(parts[1]) && parts.length === 2) src = `/lab/study.html?id=${parts[1]}`;
  else if (parts.length) notFound();
  return <iframe title="Research scroll story design laboratory" src={src} style={{position:'fixed',inset:0,width:'100%',height:'100%',border:0,background:'#f4f4f1'}} />;
}
