const form=document.querySelector('#submission-form');if(form){const summary=form.elements.resume,counter=document.querySelector('#summary-count');summary?.addEventListener('input',()=>{if(counter)counter.textContent=summary.value.length+' / 500 caractères'});form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;const values=new FormData(form);const body=[
'Bonjour les Éditions Afrique Éclat,',
'',
'Je souhaite vous présenter un projet de livre.',
'Nom : '+values.get('nom'),
'Adresse e-mail : '+values.get('email'),
'Titre : '+values.get('titre'),
'Genre : '+values.get('genre'),
'Résumé : '+values.get('resume'),
'',
'Je joins mon manuscrit DOCX si celui-ci est prêt.'
].join('\n');const subject='Projet de publication — '+values.get('titre');const link='mailto:editionsafriqueeclat@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);document.querySelector('#submission-feedback').textContent='Votre application de messagerie va s’ouvrir avec les informations saisies. Joignez votre fichier DOCX, puis envoyez le courriel.';location.href=link})}