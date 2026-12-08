"""Dataset companion: publication aggregates + schema-only, synthetic examples."""
from pathlib import Path
import json, html, re, shutil

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public/direction'; OUT.mkdir(exist_ok=True)
inventory=json.loads((ROOT/'refs/linear/direction/repository-inventory.json').read_text())
synthetic=json.loads(Path('/Users/divadbaroon/Projects/Vizpi/spring-evidence/overnight-2026-12-06/archive/exports/revision01-export.json').read_text())
assert synthetic['participant']['test'] is True, 'Only a verified synthetic export can supply examples'
query=next(e for e in synthetic['events'] if e['seq']==2315)
response=next(e for e in synthetic['events'] if e['seq']==2626)
start=next(e for e in synthetic['events'] if e['seq']==2052)['timestamp']-32
headers={f['path']:f['header'].split(',') for f in inventory['headers']}
raw_event={'timestamp':query['timestamp'],'type':query['type'],'payload':{'text':query['payload']['text'],'length':query['payload']['length']}}
base='https://github.com/divadbaroon/TutorTrace_dataset_and_benchmark/blob/uist/'
raw='https://raw.githubusercontent.com/divadbaroon/TutorTrace_dataset_and_benchmark/uist/'
files=[]
for f in inventory['files']:
    path=f['path']
    if not path.startswith('dataset/') or not path.endswith(('.csv','.json')):continue
    dep=int(re.search(r'deployment_(\d)',path).group(1))
    note='Synthetic schema illustration from the spring export. Not a row from this deployment.'
    if '/raw_telemetry/' in path:
        family='Raw telemetry'
        desc=f'D{dep}: timestamped IDE events, including code and AI interactions.'
        example={'SYNTHETIC-S01':{'student_name':'SYNTHETIC-S01','events':[raw_event]}}
        if dep==4:
            example={'students':[{'student_id':'SYNTHETIC-S01','name':'Synthetic learner','events':[raw_event]}]}
            note+=' D4 uses a students wrapper; its analysis reads the export directly.'
    elif '/behavioral_sequences/' in path:
        family='Behavioral sequences';desc=f'D{dep}: one row per classified behavioral segment, with state, subtype and boundaries.'
        example={'student_id':'SYNTHETIC-S01','segment_index':0,'behavioral_state':'seekingHelp','thinking_subtype':None,'start_time_ms':query['timestamp'],'end_time_ms':response['timestamp'],'duration_s':round((response['timestamp']-query['timestamp'])/1000,3)}
        note+=' The illustrated boundary follows E05 → E06; it is not a validated classifier output.'
    elif '/query_level/' in path:
        family='Query-level metrics';desc=f'D{dep}: per-query features describing activity around a help-seeking moment.'
        example={'student_id':'SYNTHETIC-S01','query_index':0,'total_queries':1,'is_first_query':True,'time_since_session_start_s':round((query['timestamp']-start)/1000,3),'query_length_chars':query['payload']['length'],'ai_response_length_chars':response['payload']['length']}
        note+=' Selected fields only. This illustration covers the excerpt, not the complete synthetic session.'
        if dep==3:note+=' D3 includes additional post-response columns; its schema differs from D1/D2.'
    elif '/window_level/' in path:
        family='Window-level metrics';desc=f'D{dep}: time-window features, behavioral proportions and benchmark labels.'
        events=[e for e in synthetic['events'] if start<=e['timestamp']<start+30000]
        example={'student_id':'SYNTHETIC-S01','window_start_s':0,'window_end_s':30,'query_count':sum(e['type']=='CHAT_QUERY' for e in events),'test_results':sum(e['type']=='TEST_CASE_RESULT' for e in events),'query_count_so_far':sum(e['type']=='CHAT_QUERY' for e in events)}
        note+=' Selected observed counts for a 30s excerpt; no inferred state or future label is fabricated.'
        if dep==3:note+=' D3 has a different set of label columns.'
    else:
        family='Query labels';desc=f'D{dep}: query-indexed guided/dependent help-seeking labels.'
        example={'student_id':'SYNTHETIC-S01','query_index':0,'query_type':None}
        note+=' Null is intentional: this synthetic question has not received a validated guided/dependent label.'
        if dep==3:note+=' D3 labels are model-generated and unvalidated.'
    if path in headers:assert set(example)<=set(headers[path]), path
    files.append({**f,'family':family,'description':desc,'note':note,'example':example,'schema':headers.get(path)})

def esc(s):return html.escape(str(s))
catalog=''
for family in dict.fromkeys(f['family'] for f in files):
    catalog+=f'<div class="download-family"><h3>{family}</h3>'
    for f in [x for x in files if x['family']==family]:
        filename=f['path'].split('/')[-1]; mb=f['size']/1e6
        catalog+=f'<article class="download-file"><div class="file-heading"><h4>{filename}</h4><a href="{base+f["path"]}" target="_blank" rel="noreferrer">View file ↗</a></div><p>{esc(f["description"])} <span class="file-size">{mb:.2f} MB</span></p><p class="example-note">{esc(f["note"])}</p><pre><code>{esc(json.dumps(f["example"],indent=2))}</code></pre>'
        if f['schema']:catalog+=f'<details><summary>All {len(f["schema"])} CSV columns</summary><pre><code>{esc(chr(10).join(f["schema"]))}</code></pre></details>'
        catalog+='</article>'
    catalog+='</div>'
extras=[f for f in inventory['files'] if not f['path'].startswith('dataset/') and not any(part.startswith('.') for part in Path(f['path']).parts)]
def purpose(path):
    name=path.rsplit('/',1)[-1]
    known={'README.md':'Release overview, deployment counts and reproduction commands.','datanotes.md':'Deployment identification, D4 format and release caveats.','datasheet.md':'Dataset documentation; some author-confirmation fields remain open.','croissant.json':'Machine-readable metadata retained from an older scope; use the paper and current README for counts.','manifest.yaml':'Deployment paths, enabled splits and benchmark task switches.','main.py':'Loads D1–D3 raw exports; D4 is read separately.','prepare_data.py':'Legacy derived-data builder; the release notes document an import issue.','requirements.txt':'Python dependencies.','telemetry_events.yaml':'Event types and six IDE regions.','auto_segmenter.py':'Rule-based behavioral segmentation.','codes.py':'Behavioral codes and event sets.'}
    if name in known:return known[name]
    if path.startswith('analysis/'):return 'Paper analysis and reproducibility: '+name.replace('.py','').replace('_',' ')+'.'
    if path.startswith('benchmark/'):return 'Extended benchmark tooling, beyond the paper: '+name.replace('.py','').replace('_',' ')+'.'
    if path=='figures/stats/dataset_stats.json':return 'Preserved aggregate dataset statistics from extended material; not the UIST release scope.'
    if path=='figures/table/results_tables.html':return 'Generated result tables from the preserved tooling.'
    if path.startswith('figures/'):return 'Dataset statistics and figure-generation tooling.'
    return 'Repository support file.'
extra_html=''.join(f'<tr><td><a href="{base+f["path"]}" target="_blank" rel="noreferrer">{esc(f["path"])}</a></td><td>{esc(purpose(f["path"]))}</td></tr>' for f in extras)

bib='''@inproceedings{barron2026tutortrace,
  author = {Barron, David and Tang, Xiaohang and Dwisantika, Rezky and Kim, Minsun and Smith IV, David H. and Cui, Jiaming and Chen, Yan},
  title = {TutorTrace: A Dataset and Taxonomy for Classifying Learner Behavioral States during AI-Assisted Programming Education},
  year = {2026},
  booktitle = {The 39th Annual ACM Symposium on User Interface Software and Technology},
  series = {UIST '26},
  publisher = {Association for Computing Machinery},
  address = {New York, NY, USA},
  location = {Detroit, MI, USA},
  numpages = {21},
  doi = {10.1145/3830398.3830712},
  url = {https://doi.org/10.1145/3830398.3830712}
}'''
(OUT/'tutortrace.bib').write_text(bib+'\n')
shutil.copyfile('/Users/divadbaroon/Projects/Vizpi/vizpi_frontend/public/paper/tutortrace-paper-thumb.png',OUT/'paper-thumb.png')
page='''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>TutorTrace · Dataset</title><link rel="stylesheet" href="/direction/style.css"><link rel="stylesheet" href="/direction/dataset.css"><script defer src="/direction/dataset.js"></script></head><body class="dataset-page"><a class="skip" href="#dataset">Skip to the dataset</a><header class="site-header"><a class="brand" href="#top">David Barron <span>/ Research</span></a><nav aria-label="Dataset sections"><a href="#dataset">Dataset</a><a href="#collection">Collection</a><a href="#representation">Representation</a><a href="#downloads">Downloads</a><a class="compare-link" href="/research/lab/linear/compare" target="_top">Compare <b>D</b></a></nav></header><main class="dataset-main">
<section class="dataset-hero" id="top"><p class="kicker">UIST ’26 · DATASET & TAXONOMY</p><h1>TutorTrace</h1><p class="dataset-subtitle">A Dataset and Taxonomy for Classifying Learner Behavioral States during AI-Assisted Programming Education</p><div class="resource-buttons"><a href="https://doi.org/10.1145/3830398.3830712" target="_blank" rel="noreferrer">Paper ↗</a><button id="show-bibtex">BibTeX</button><a href="https://github.com/divadbaroon/TutorTrace_dataset_and_benchmark/tree/uist" target="_blank" rel="noreferrer">Dataset ↗</a></div><figure class="story-video"><video controls playsinline preload="none" poster="/direction/media/a-desktop-interface.png" aria-label="Version A full-page research story recording"><source src="/direction/media/a-desktop.mp4" type="video/mp4"><a href="/direction/media/a-desktop.mp4">Download the Version A video</a></video><figcaption>One synthetic session, from interface to evidence. Version A · desktop walkthrough.</figcaption></figure></section>
<section id="abstract" class="data-section abstract"><div><p class="kicker">THE PAPER</p><h2>Abstract</h2><p class="lead">AI tutors see a learner’s question. TutorTrace adds the activity that led to it.</p><p>TutorTrace turns low-level IDE telemetry into a continuously available description of programming activity. The dataset spans four deployments in two introductory Python courses, with 480 students, approximately 180K events, 13,633 behavioral segments and 27 observable metrics.</p><p>Its three-window taxonomy describes activity before the first AI query, between queries and across a session. A preliminary classroom comparison examines how behavior-aware prompts relate to learners’ subsequent activity. The aim is to make behavioral context available for tutoring and research.</p><p class="authors">David Barron · Xiaohang Tang · Rezky Dwisantika · Minsun Kim · David H. Smith IV · Jiaming Cui · Yan Chen</p><a class="text-link" href="https://doi.org/10.1145/3830398.3830712" target="_blank" rel="noreferrer">Read the UIST ’26 paper ↗</a></div><a class="paper-thumbnail" href="https://doi.org/10.1145/3830398.3830712" target="_blank" rel="noreferrer"><img src="/direction/paper-thumb.png" alt="First page of the TutorTrace UIST 2026 paper"><span>TutorTrace · UIST ’26 · 21 pages</span></a></section>
<section id="dataset" class="data-section"><p class="kicker">01 / THE DATASET</p><h2>From classroom activity<br>to a research resource.</h2><div class="dataset-stats"><div><strong>480</strong><span>students</span></div><div><strong>4</strong><span>deployments · 2 intro Python courses</span></div><div><strong>~180K</strong><span>telemetry events</span></div><div><strong>37</strong><span>event types · 6 IDE regions</span></div><div><strong>13,633</strong><span>behavioral segments</span></div><div><strong>27</strong><span>observable metrics</span></div><div><strong>1,386</strong><span>AI interactions reported in the paper</span></div></div><p class="note">The paper’s event count excludes continuous MOUSE_MOVE sampling. All interactive examples on this page come from a separate synthetic spring-study export.</p><p class="note">Release reconciliation: the repository’s per-deployment table totals 1,414 AI interactions; the paper reports 1,386. These scopes are not silently combined. See <a href="https://github.com/divadbaroon/TutorTrace_dataset_and_benchmark/blob/uist/datanotes.md" target="_blank" rel="noreferrer">data notes</a> and the paper before comparing totals.</p></section>
<section id="collection" class="data-section"><p class="kicker">02 / DATA COLLECTION</p><h2>The IDE is the instrument.</h2><p class="lead">Code, tests, terminal output, task text and Cosmo sit in one workspace. Interactions leave a timestamped trace.</p><figure class="collection-image"><img src="/direction/media/a-desktop-ide.png" alt="Synthetic spring-study IDE with Trio task, Cosmo, code and output"><figcaption>Spring-study interface shown with synthetic content. The paper’s deployments used Playlist and Grade Book tasks.</figcaption></figure><div class="table-wrap"><table><caption>Four deployments in the UIST release</caption><thead><tr><th>Deployment</th><th>Task</th><th>Students</th><th>Role</th></tr></thead><tbody><tr><td>D1</td><td>Playlist</td><td>190</td><td>Taxonomy development</td></tr><tr><td>D2</td><td>Playlist</td><td>113</td><td>Taxonomy development</td></tr><tr><td>D3</td><td>Grade Book</td><td>70</td><td>Classroom baseline</td></tr><tr><td>D4</td><td>Grade Book</td><td>107</td><td>Behavior-aware prompts</td></tr></tbody></table></div><p class="note">Six instrumented regions: code editor, chat, terminal, task description, tests and workspace background. See the <a href="https://github.com/divadbaroon/TutorTrace_dataset_and_benchmark/blob/uist/constants/telemetry_events.yaml" target="_blank" rel="noreferrer">event schema</a>.</p></section>
<section id="representation" class="data-section"><p class="kicker">03 / REPRESENTATION</p><h2>Events become context.</h2><div class="representation-flow"><article><span>01</span><h3>Telemetry</h3><p>Timestamped actions in six IDE regions.</p><code>CHAT_QUERY · CODE_TYPE<br>TEST_CASE_RESULT</code></article><div class="flow-branches"><article><span>02A</span><h3>Observable metrics</h3><p>27 measures of activity and timing.</p></article><article><span>02B</span><h3>Behavioral sequences</h3><p>Thinking, Implementing, Testing, Debugging and Seeking help.</p></article></div><article><span>03</span><h3>Behavioral profiles</h3><p>Patterns across three windows of help-seeking.</p><code>Before · Between · Across</code></article></div><div class="agreement"><strong>78–87%</strong><p>Overall pairwise agreement across automated classification, expert labels and student self-reports.</p></div><p class="note">Testing was excluded from this agreement analysis because test executions were directly observed. Activity labels describe observable behavior; they do not establish understanding.</p></section>
<section id="uses" class="data-section"><p class="kicker">04 / USES</p><h2>Three windows on<br>help-seeking.</h2><div class="taxonomy"><article><span>W1 / BEFORE THE FIRST QUERY</span><h3>How did the learner arrive?</h3><p>Cold Start · Oriented · Struggling</p></article><article><span>W2 / BETWEEN QUERIES</span><h3>What happened after help?</h3><p>Passive · Iterating · Debugging · Spinning</p></article><article><span>W3 / ACROSS THE SESSION</span><h3>What pattern recurs?</h3><p>Passive Re-querying · Active Testing · Untested Editing</p></article></div><div class="classroom"><div><h3>A classroom comparison.</h3><p>Passive inter-query windows accounted for 50.0% in the baseline deployment and 20.7% with behavior-aware prompts.</p><p class="note">Preliminary, nonrandomized comparison: 48 and 85 eligible AI users. This association does not establish causality or learning gains.</p></div><div class="comparison-bars" role="img" aria-label="Passive inter-query windows: baseline 50.0 percent, behavior-aware prompts 20.7 percent"><div><span>Baseline</span><i style="--bar:100%"></i><strong>50.0%</strong></div><div><span>Behavior-aware</span><i style="--bar:41.4%"></i><strong>20.7%</strong></div></div></div></section>
<section id="downloads" class="data-section"><p class="kicker">05 / DOWNLOADS</p><h2>Start with the files.</h2><p class="lead">Four raw exports. Three deployments with derived layers. Every data file is listed below, with an example built from the synthetic spring export.</p><div class="download-notes"><p><strong>Raw vs. derived.</strong> D4 ships raw telemetry only. Derived sequences, metrics and query labels cover D1–D3.</p><p><strong>Examples.</strong> JSON objects show selected field names from each file’s schema; CSV examples are presented as objects for readability. They are illustrative records, not rows from the research dataset. Unavailable labels remain null.</p><p><strong>Validation.</strong> Guided/dependent query-label validation covers D1–D2. D3 labels are unvalidated. Window-level and query-level CSVs contain additional benchmark columns beyond the paper’s 27 metrics.</p></div><nav class="download-index" aria-label="Download groups"><a href="#raw-files">Raw telemetry</a><a href="#derived-files">Derived layers</a><a href="#repo-files">Code & documentation</a></nav><div id="raw-files">__CATALOG__</div><details id="repo-files" class="repo-files"><summary>All analysis, benchmark, schema and documentation files</summary><p>Supporting code, metadata and generated summaries are listed here. They are not participant-record downloads. Hidden system files are omitted.</p><div class="table-wrap"><table><thead><tr><th>File</th><th>Contains</th></tr></thead><tbody>__EXTRAS__</tbody></table></div></details><p class="note">Repository inventory checked at commit <code>__COMMIT__</code> on the <code>uist</code> branch. The preserved Croissant metadata describes an older scope; this page follows the UIST paper and current README.</p></section><footer class="page-footer"><span>TutorTrace · UIST ’26</span><a href="/research/lab/linear/a" target="_top">Watch the research story →</a><a href="https://doi.org/10.1145/3830398.3830712" target="_blank" rel="noreferrer">DOI 10.1145/3830398.3830712</a></footer></main><dialog id="bibtex-dialog"><div class="dialog-heading"><h2>Cite TutorTrace</h2><button id="close-bibtex" aria-label="Close citation">Close</button></div><pre id="bibtex-code">__BIB__</pre><div class="dialog-actions"><button id="copy-bibtex">Copy BibTeX</button><a download href="/direction/tutortrace.bib">Download .bib</a><span id="copy-status" aria-live="polite"></span></div></dialog></body></html>'''
page=page.replace('__CATALOG__',catalog.replace('<div class="download-family"><h3>Behavioral sequences','<div class="download-family" id="derived-files"><h3>Behavioral sequences')).replace('__EXTRAS__',extra_html).replace('__COMMIT__',inventory['commit'][:7]).replace('__BIB__',esc(bib))
(OUT/'dataset.html').write_text(page)
(OUT/'dataset-examples.json').write_text(json.dumps({'source':'Verified synthetic spring export; participant.test=true','sourceSequences':[2315,2626],'inventoryCommit':inventory['commit'],'files':files},indent=2))
(ROOT/'refs/linear/direction/content-audit.json').write_text(json.dumps({'syntheticTestFlag':True,'dataFileCount':len(files),'repositoryCommit':inventory['commit'],'countsNote':'Paper 1,386 AI interactions; release table 428+540+190+256 = 1,414. Both explicitly identified.','realParticipantRecordsFetched':0},indent=2))
print(f'Built dataset companion with {len(files)} individually documented data files and {len(extras)} supporting files.')
