const dialog=document.getElementById('bibtex-dialog');
document.getElementById('show-bibtex').addEventListener('click',()=>dialog.showModal());
document.getElementById('close-bibtex').addEventListener('click',()=>dialog.close());
document.getElementById('copy-bibtex').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(document.getElementById('bibtex-code').textContent);document.getElementById('copy-status').textContent='Copied.'}catch{document.getElementById('copy-status').textContent='Select the citation above to copy it.'}});
document.documentElement.dataset.ready='true';
