export const metadata = {
  title: 'One session, six views · David Barron',
  description: 'Phase A2 motion study: interface, telemetry, behaviors and an illustrative learning signal.',
  robots: { index: false, follow: false },
};

export default function LinearStudyPage() {
  return <iframe title="One session, six views — research motion study" src="/linear/index.html" style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', border: 0, background: '#0b0d10', zIndex: 100 }} />;
}
