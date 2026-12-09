const form = document.querySelector('#submission-form');
if (form) {
  const summary = form.elements.resume;
  const counter = document.querySelector('#summary-count');
  const fileInput = document.querySelector('#submission-file');
  const fileName = document.querySelector('#submission-file-name');
  const feedback = document.querySelector('#submission-feedback');
  const maxFileSize = 20 * 1024 * 1024;
  const allowedExtensions = /\.(doc|docx|pdf)$/i;

  summary?.addEventListener('input', () => {
    if (counter) counter.textContent = `${summary.value.length} / 500 caractères`;
  });

  fileInput?.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (!file) {
      fileName.textContent = 'Aucun fichier sélectionné';
      feedback.textContent = '';
      return;
    }
    if (!allowedExtensions.test(file.name) || file.size > maxFileSize) {
      fileInput.value = '';
      fileName.textContent = 'Aucun fichier sélectionné';
      feedback.textContent = file.size > maxFileSize ? 'Le fichier dépasse la limite de 20 Mo.' : 'Choisissez un fichier DOC, DOCX ou PDF.';
      return;
    }
    fileName.textContent = `${file.name} · ${(file.size / (1024 * 1024)).toFixed(1)} Mo`;
    feedback.textContent = 'Fichier prêt à être joint au message.';
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const file = fileInput?.files?.[0];
    if (file && (file.size > maxFileSize || !allowedExtensions.test(file.name))) {
      feedback.textContent = 'Choisissez un fichier DOC, DOCX ou PDF de 20 Mo maximum.';
      return;
    }
    const body = [
      'Bonjour les Éditions Afrique Éclat,', '',
      'Je souhaite vous présenter un projet de livre.',
      `Nom : ${values.get('nom')}`,
      `Adresse e-mail : ${values.get('email')}`,
      `Titre : ${values.get('titre')}`,
      `Genre : ${values.get('genre')}`,
      `Résumé : ${values.get('resume')}`,
      '',
      file ? `Manuscrit sélectionné : ${file.name} (à joindre si votre messagerie ne l’ajoute pas automatiquement).` : 'Je pourrai transmettre mon manuscrit lors de nos échanges.'
    ].join('\n');
    const subject = `Projet de publication — ${values.get('titre')}`;

    if (file && navigator.canShare && navigator.share && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: subject, text: body });
        feedback.textContent = 'Le panneau de partage s’est ouvert. Choisissez votre application de messagerie et vérifiez le fichier avant l’envoi.';
        return;
      } catch (error) {
        if (error?.name === 'AbortError') {
          feedback.textContent = 'Partage annulé. Votre fichier reste sélectionné ; vous pouvez réessayer.';
          return;
        }
      }
    }

    const link = `mailto:editionsafriqueeclat@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    feedback.textContent = file
      ? 'Votre messagerie va s’ouvrir. Ajoutez-y le fichier indiqué avant d’envoyer le courriel.'
      : 'Votre messagerie va s’ouvrir avec les informations saisies.';
    location.href = link;
  });
}
