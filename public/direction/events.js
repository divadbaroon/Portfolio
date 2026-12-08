export const EVENTS = [
  ['E01','00:00.032','PANEL_SCROLL','description · top 0',0,2052],
  ['E02','00:00.039','EDITOR_SELECTION','caret · anchor 0',0,2062],
  ['E03','00:19.579','FOCUS_CHANGE','target · chat-input',4,2136],
  ['E04','00:19.597','CHAT_TYPE','composing a question',4,2144],
  ['E05','00:19.793','CHAT_QUERY','What does a nursery wait for?',4,2315],
  ['E06','00:22.262','CHAT_RESPONSE','child tasks finish or cancel',4,2626],
  ['E07','00:28.920','FOCUS_CHANGE','target · editor',1,2651],
  ['E08','00:28.958','CODE_TYPE','timer + delayed_hello',1,2660],
  ['E09','00:28.961','EDITOR_SELECTION','caret · anchor 141',1,2678],
  ['E10','00:37.088','RUN_REQUEST','main.py · Trio',2,2756],
  ['E11','00:49.528','RUN_RESULT','exit 0 · 2,598 ms',2,4125],
  ['E12','00:49.535','TEST_CASE_RESULT','4 / 4 tests passed',2,4283],
].map(([id,time,type,detail,group,sourceSeq])=>({id,time,type,detail,group,sourceSeq}));

export const GROUPS=['Thinking','Implementing','Testing','Debugging','Seeking help'];
