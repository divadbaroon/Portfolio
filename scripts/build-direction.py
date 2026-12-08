"""Build the content-only direction variants. Never copies reference footage."""
from pathlib import Path
import json, re, shutil, html

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/direction'
OUT.mkdir(exist_ok=True)
source = (ROOT / 'public/linear/index.html').read_text()
ide = source[source.index('    <div class="ide"'):source.index('    <p class="caption">')].strip()
# The outer .ide-wrap closing tag belongs to C, not to the IDE content.
ide = ide.removesuffix('</div>').rstrip() if ide.count('<div') < ide.count('</div>') else ide
# Extract by balanced div tags, rather than changing the current page.
start = source.index('<div class="ide"')
depth = 0
for match in re.finditer(r'<div\b[^>]*>|</div>', source[start:]):
    depth += -1 if match.group().startswith('</') else 1
    if depth == 0:
        ide = source[start:start + match.end()]
        break
ide = re.sub(r' data-anchor="[^"]+"', '', ide)
css = (ROOT / 'public/linear/style.css').read_text()
# Content styling for the supplied spring IDE only. No C scene/scroll styles.
ide_css = '\n'.join(line for line in css.splitlines() if line.startswith('.ide{'))
if not ide_css:
    raise RuntimeError('IDE content stylesheet not found')
(OUT / 'ide.css').write_text(ide_css)
(OUT / 'ide.html').write_text(ide)
story = (ROOT / 'public/linear/story.js').read_text()
events = story[story.index('const EVENTS = ['):story.index('const GROUPS=')]
(OUT / 'events.js').write_text(events.replace('const EVENTS', 'export const EVENTS') + "\nexport const GROUPS=['Thinking','Implementing','Testing','Debugging','Seeking help'];\n")
draw = story[story.index("const ns='http://www.w3.org/2000/svg';"):story.index('const plateCopy=')]
(OUT / 'drawings.js').write_text(draw.replace('function drawing(', 'export function drawing('))
params = (ROOT / 'refs/linear/recreation/parameters.js').read_text()
(OUT / 'baseline.js').write_text(params.replace('// Values measured from rendered output. Geometry belongs only to this local study.', '// Pass 9: numerical baseline measured in the local neutral study. Original implementation and David’s content.'))

template = '''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>David Barron · Research direction</title><link rel="preload" href="/lab/fonts/inter.ttf" as="font" type="font/ttf" crossorigin><link rel="stylesheet" href="/direction/ide.css"><link rel="stylesheet" href="/direction/style.css"><script type="module" src="/direction/story.js"></script></head><body>
<a class="skip" href="#interface">Skip to the story</a>
<header class="site-header"><a class="brand" href="#interface">David Barron <span>/ Research</span></a><nav aria-label="Research scenes"><a href="#how">How it works</a><a href="#telemetry">Telemetry</a><a href="#behaviors">Behaviors</a><a href="#signal">Signal</a><a href="/research/lab/linear/compare" target="_top" class="compare-link">Compare <b id="version-label">A</b></a></nav></header>
<main class="story-main">
<section class="hero" id="interface" aria-labelledby="hero-title"><div class="hero-heading"><h1 id="hero-title"><span class="line">See how students learn</span><span class="line">while they code with AI.</span></h1></div><p class="hero-sub">A finished program shows what works. The session shows how the student got there.</p><div class="hero-product">__IDE__</div></section>
<section class="manual" id="how" aria-labelledby="manual-title"><h2 class="manual-heading" id="manual-title"><span>Four views of the same work.</span> From the interface, to the events it records, to patterns of behavior, to a reason to look more closely.</h2><div class="manual-grid" id="figures"></div></section>
<section class="telemetry" id="telemetry" aria-labelledby="telemetry-title"><div class="film"><div class="shot-frame"><div class="film-layer" id="row-field" role="list" aria-label="Twelve events from synthetic session S01"></div></div><div class="film-vignette"></div></div><div class="film-title"><p>Telemetry · synthetic session S01</p><h2 id="telemetry-title">A session, one event<br>at a time.</h2></div><p class="field-note">Twelve events from one excerpt · same IDs in the board below.</p></section>
<section class="intake" id="behaviors" aria-labelledby="behavior-title"><div class="section-copy"><h2 id="behavior-title">From events to<br>patterns of work.</h2><div><p>TutorTrace’s five behavior categories provide a way to read the sequence.</p><small>Thinking is inferred. No debugging episode is evidenced in this excerpt.</small></div></div><div class="intake-stage"><div class="issue-board" tabindex="0" role="region" aria-label="Five behavior groups; scroll horizontally to view every group"><div class="board-track" id="board"></div></div><article class="conversation"><header><span>Cosmo</span><small>Session S01 · synthetic</small></header><div class="messages"><div class="message"><i class="avatar">S</i><div class="body"><span class="name">Student</span><span class="time">00:19.793 · E05</span><p>What does a Trio nursery wait for?</p></div></div><div class="message"><i class="avatar cosmo-avatar">C</i><div class="body"><span class="name">Cosmo</span><span class="time">00:22.262 · E06</span><p>It waits for its child tasks to finish or be cancelled.</p></div></div></div><div class="composer-box"><p>Then: edit the code, run it, check the tests.</p><span class="event-chain">E08 → E10 → E12</span><div class="composer-actions"><span id="thread-status" aria-live="polite">One question. One run. Four passing tests.</span><button id="thread-replay" aria-label="Replay the response highlight">Replay</button></div></div></article><p class="board-hint">Scroll the board to view all five groups →</p></div><div class="feature-footer"><span>S01 · one synthetic session</span><span>Thinking · Implementing · Testing</span><span>Debugging · Seeking help</span><span>Labels describe activity, not understanding.</span></div></section>
<section class="planning" id="signal" aria-labelledby="signal-title"><div class="section-copy"><h2 id="signal-title">Where should we<br>look more closely?</h2><div><p>A pattern can suggest a follow-up. It still needs a later task without AI.</p><small>Illustrative. No study results are shown here.</small></div></div><div class="plan-graphic"><div class="timeline" aria-label="Synthetic session sequence"><div class="time-grid" aria-hidden="true"></div><div class="time-track question-track"><span>Question · E05</span></div><div class="time-track edit-track"><span>Edit · E08</span></div><div class="time-track run-track"><span>Run and check · E10–E12</span></div></div><div class="plot-panel"><header>Illustrative activity patterns</header><div class="plot" id="plot" aria-hidden="true"></div><div class="plot-axis"><span>Kept working on their own</span><span>Worth a closer look</span></div><p class="plot-note">Schematic marks. No cohort sizes or thresholds.</p></div></div></section>
<section class="applications" id="applications" aria-labelledby="applications-title"><div class="section-copy"><h2 id="applications-title">A first look.<br>Then a human check.</h2><p>Use the trace to choose a useful question. Let people decide what happens next.</p></div><div class="applications-grid"><article><small>01 / ORAL CHECK</small><h3>Ask about this code.</h3><p>What happens to <code>timer</code> if <code>delayed_hello</code> raises an error inside the nursery?</p><code>nursery.start_soon(timer)</code><footer>A possible follow-up, not an automated grade.</footer></article><article><small>02 / INSTRUCTOR VIEW</small><h3>Follow the evidence.</h3><p>See the question, the next edit and the run together before drawing a conclusion.</p><div class="evidence-chain">E05 <span>Question</span> → E08 <span>Edit</span> → E12 <span>Check</span></div><footer>Every summary should lead back to its events.</footer></article><article><small>03 / STUDENT VIEW</small><h3>Reflect on the process.</h3><p>You asked about nurseries, changed the code, then ran four passing tests. Can you explain why it works?</p><div class="evidence-chain">1 question · 1 run · 4 tests passed</div><footer>Counts describe this excerpt, not learning.</footer></article></div></section>
<footer class="page-footer"><span>David Barron · Research</span><a href="/research/lab/dataset" target="_top">Explore the TutorTrace dataset →</a><span>Synthetic demonstration · Pass 9</span></footer></main><div id="carry-layer" aria-hidden="true"></div><noscript><p>This study needs JavaScript for its diagrams. The task and explanation remain readable.</p></noscript></body></html>'''
(OUT / 'story.html').write_text(template.replace('__IDE__',ide))

for route,title,src in [
 ('linear/a','Linear swap · Direction A','/direction/story.html?version=a'),
 ('linear/b','Linear plus one idea · Direction B','/direction/story.html?version=b'),
 ('linear/compare','Compare research directions · Pass 9','/direction/compare.html'),
 ('dataset','TutorTrace dataset · David Barron','/direction/dataset.html'),
]:
    path=ROOT/'app/research/lab'/route/'page.js'; path.parent.mkdir(parents=True,exist_ok=True)
    path.write_text("export const metadata = {title: "+json.dumps(title)+", robots:{index:false,follow:false}};\nexport default function Page(){return <iframe title="+json.dumps(title)+" src="+json.dumps(src)+" style={{position:'fixed',inset:0,width:'100%',height:'100%',border:0,background:'#08090a',zIndex:100}}/>;}\n")
print('Built A/B content and four isolated lab routes.')
