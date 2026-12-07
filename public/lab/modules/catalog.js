export const groups = [
 {id:'it',boundary:'interface',from:'Interface',to:'Telemetry',caption:'Each action keeps its place in the record.',items:[
 ['Event rain','Shared element','Actions lift from the editor, chat and Run, then settle into their own rows.','A'],
 ['Block relay','Blocks','The interface breaks into small pieces that carry each action into the stream.','C'],
 ['X-ray scanner','Scanner','A moving edge exposes the record beneath the visible action.','B'],
 ['Cursor dive','Zoom-through','Follow the editing point into the event representation.','A'],
 ['Exploded planes','3D stack','Tilt the interface away to see the event plane it produces.','B']]},
 {id:'tb',boundary:'telemetry',from:'Telemetry',to:'Behaviors',caption:'The same events become a pattern of work.',items:[
 ['Lane fusion','Shared element','Related rows find a lane; their pieces remain visible inside the band.','A'],
 ['Time-axis compression','Timeline','Rows become moments, then gather into behavior spans.','C'],
 ['Accordion','Compression','Long rows fold into compact, readable behavior bands.','B'],
 ['Braided paths','Continuous camera','Separate event threads cross in depth and meet their behavior lanes.','A'],
 ['Stacked windows','3D stack','Events assemble into small windows of activity, then flatten.','B']]},
 {id:'bp',boundary:'behaviors',from:'Behaviors',to:'Prediction',caption:'A pattern becomes a signal to check.',items:[
 ['Convergence','Shared element','The session’s behavior pieces collect into one traceable signal.','A'],
 ['Gauge pour','Timeline','Behavior marks travel into a compact signal meter.','A'],
 ['Axes rotation','3D stack','Behavior bands become the frame around a session signal.','B'],
 ['Evidence lens','Zoom-through','Move closer to the place where the evidence meets.','C'],
 ['Ribbon fold','Compression','Fold the behavior sequence into a single compact representation.','B']]},
 {id:'pa',boundary:'prediction',from:'Prediction',to:'Applications',caption:'The signal opens into something a person can use.',items:[
 ['Point to card','Shared element','The session point opens into Sophia’s optional oral check.','A'],
 ['Camera pullback','Continuous camera','Pull back to find the signal inside an instructor’s view.','B'],
 ['Three views','Shared element','One signal carries its evidence into three human decisions.','C'],
 ['Evidence folio','3D stack','The signal unfolds into a small folio of applications.','B'],
 ['Continuous corridor','Continuous camera','Travel with the evidence through the three application views.','C']]}
];
export const studies=groups.flatMap(g=>g.items.map((a,i)=>({id:`${g.id}-${i+1}`,boundary:g.boundary,variant:i,from:g.from,to:g.to,title:a[0],technique:a[1],description:a[2],format:a[3],caption:g.caption})));
export const plans=[
 {id:'a',name:'A · Follow one session',format:'Demo, then walkthrough',sequence:['it-1','tb-1','bp-1','pa-1'],palette:'light',density:'rich',duration:60,description:'A complete replay, then four quiet transformations. The clearest first encounter.'},
 {id:'b',name:'B · Look beneath the surface',format:'Annotated walkthrough',sequence:['it-3','tb-3','bp-3','pa-2'],palette:'light',density:'minimal',duration:60,description:'A scanner, compressed rows and a camera pullback. Precise annotations do the explaining.'},
 {id:'c',name:'C · Make the evidence',format:'Hands-on companion',sequence:['it-2','tb-2','bp-4','pa-3'],palette:'dark',density:'rich',duration:60,description:'A rehearsal of the hands-on flow. The live typing experiment is in Content C.'}
];
