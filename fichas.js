(() => {
  const musicPath = 'recursos/musica/';
  const imagePath = 'recursos/imagenes/';
  const audioWorks = {
    'canto-virgen': {
      audio: `${musicPath}Canto a la Virgen de Sopetrán de Jarandilla.mp3`,
      audioTitle: 'Canto a la Virgen de Sopetrán de Jarandilla',
      image: `${imagePath}virgen.png`,
      imageAlt: 'Representación artística de la Virgen',
      imageCaption: 'Virgen · Recreación artística',
      contextImage: `${imagePath}Ermita.png`,
      contextImageAlt: 'Representación artística de la ermita de Sopetrán',
      contextImageCaption: 'Ermita de Sopetrán · Recreación artística',
      history: 'Este canto, hoy, en el otoño de 2026, está en desuso y prácticamente olvidado. La primera vez que un servidor tuvo noticias de él fue a principios de los años sesenta del siglo XX. Este menda-lerenda tenía entonces diez años y, como no podía ser de otra manera, fue mi abuela materna, quien me enseño dicho canto, mi abuela se llamaba Librada Cañadas Ruiz, nacida en Jarandilla en julio de 1883 y fallecida en agosto de 1983,y un servidor tuvo la suerte de convivir con ella  durante muchos  años y en ese tiempo, me cantó muchas veces esta canción. Poco a poco, se me fue grabando en el corazón y en la memoria. Y dicha canto lo publiqué por primera vez en 1992, en la revista-programa de las fiestas del Cristo de Jarandilla. Hoy, otoño de 2026, vuelvo a publicarla cantada con su tono original, para que quede en la historia de Jarandilla. Narrada por Hilario, poeta jarandillano del siglo XXI.'
    },
    rogativa: {
      audio: `${musicPath}Canto al cristo de la Caridad.mp3`,
      audioTitle: 'Canto al Cristo de la Caridad',
      image: `${imagePath}cristo.png`,
      imageAlt: 'Representación artística del Cristo en la cruz',
      imageCaption: 'Cristo · Recreación artística',
      contextImage: `${imagePath}altar.png`,
      contextImageAlt: 'Representación artística de un altar religioso',
      contextImageCaption: 'Altar · Recreación artística',
      history: 'Como no podía ser de otra forma, esta rogativa al Santísimo Cristo, al igual que el canto a la Santísima Virgen de Sopetrán, me la cantó muchas veces mi abuela durante los años en que tuve la suerte de convivir con ella, en las décadas de 1960 y 1970. Como ya relato en mi libro Lazos de Historia y Poesía, el milagro tuvo lugar en Jarandilla de la Vera el 8 de abril de 1817. Ese día, por primera vez, el pueblo de Jarandilla sacó en procesión la sagrada imagen del Cristo Crucificado desde su ermita del Humilladero, situada en la avenida del Santo Cristo, s/n, hasta la parroquia de Santa María de la Torre, en la plaza de la Constitución (antigua fortaleza templaria). Durante la procesión le cantaron estos versos. Hoy, en el otoño de 2026, están en desuso y casi olvidados, pero gracias a la técnica y a los medios actuales podéis escucharlos en su canto original.'
    },
    'un-hombre-sin-fe': {
      audio: `${musicPath}Un hombre sin fe.mp3`,
      audioTitle: 'Un hombre sin fe',
      autor: 'Título de la canción: Un hombre sin fe. Autor de la música y la letra: Hilario, poeta jarandillano del siglo XXI.',
      image: `${imagePath}fondo.png`,
      imageAlt: 'Imagen del archivo cultural de Jarandilla',
      imageCaption: 'Archivo cultural de Jarandilla',
      contextImage: `${imagePath}Ermita.png`,
      contextImageAlt: 'Ermita de Jarandilla',
      contextImageCaption: 'Jarandilla de la Vera'
    },
    'despierta-companera': {
      audio: `${musicPath}Despierta ya compañera.mp3`,
      audioTitle: 'Despierta ya compañera',
      autor: 'Autor de la música y la letra: Hilario Martínez Morales, poeta jarandillano del siglo XXI.',
      image: `${imagePath}fondo.png`,
      imageAlt: 'Imagen del archivo cultural de Jarandilla',
      imageCaption: 'Archivo cultural de Jarandilla',
      contextImage: `${imagePath}Ermita.png`,
      contextImageAlt: 'Ermita de Jarandilla',
      contextImageCaption: 'Jarandilla de la Vera'
    },
    'el-viento-me-dara-la-razon': {
      audio: `${musicPath}El Viento Me Dará la Razón (1).mp3`,
      audioTitle: 'El Viento Me Dará la Razón',
      autor: 'Autor de la música y la letra: Hilario Martínez Morales, poeta jarandillano del siglo XXI.',
      image: `${imagePath}fondo.png`,
      imageAlt: 'Imagen del archivo cultural de Jarandilla',
      imageCaption: 'Archivo cultural de Jarandilla',
      contextImage: `${imagePath}Ermita.png`,
      contextImageAlt: 'Ermita de Jarandilla',
      contextImageCaption: 'Jarandilla de la Vera'
    },
    'la-muerte-de-viriato': {
      audio: `${musicPath}La muerte de Viriato.mp3`,
      audioTitle: 'La muerte de Viriato',
      autor: 'Autor de la música y la letra: Hilario Martínez Morales, poeta jarandillano del siglo XXI.',
      image: `${imagePath}fondo.png`,
      imageAlt: 'Imagen del archivo cultural de Jarandilla',
      imageCaption: 'Archivo cultural de Jarandilla',
      contextImage: `${imagePath}Ermita.png`,
      contextImageAlt: 'Ermita de Jarandilla',
      contextImageCaption: 'Jarandilla de la Vera'
    },
    'los-escobazos': {
      audio: `${musicPath}los escobazos.mp3`,
      audioTitle: 'Los Escobazos',
      autor: 'Autor de la música y la letra: Hilario Martínez Morales, poeta jarandillano del siglo XXI.',
      image: `${imagePath}fondo.png`,
      imageAlt: 'Imagen del archivo cultural de Jarandilla',
      imageCaption: 'Archivo cultural de Jarandilla',
      contextImage: `${imagePath}Ermita.png`,
      contextImageAlt: 'Ermita de Jarandilla',
      contextImageCaption: 'Jarandilla de la Vera'
    },
    'venero-del-emperador': {
      audio: `${musicPath}Venero del Emperador.mp3`,
      audioTitle: 'Venero del Emperador',
      autor: 'Autor de la música y la letra: Hilario Martínez Morales, poeta jarandillano del siglo XXI.',
      image: `${imagePath}fondo.png`,
      imageAlt: 'Imagen del archivo cultural de Jarandilla',
      imageCaption: 'Archivo cultural de Jarandilla',
      contextImage: `${imagePath}Ermita.png`,
      contextImageAlt: 'Ermita de Jarandilla',
      contextImageCaption: 'Jarandilla de la Vera'
    },
    'la-vera-y-mi-dulce-companera': {
      audio: `${musicPath}la vera y mi dulce compañera. (4).mp3`,
      audioTitle: 'La Vera y mi dulce compañera',
      autor: 'Compositor de la música y autor de la letra: Hilario, poeta jarandillano del siglo XXI.',
      format: 'Duración: 4:35',
      image: `${imagePath}fondo.png`,
      imageAlt: 'Imagen del archivo cultural de Jarandilla',
      imageCaption: 'Archivo cultural de Jarandilla',
      contextImage: `${imagePath}Ermita.png`,
      contextImageAlt: 'Ermita de Jarandilla',
      contextImageCaption: 'Jarandilla de la Vera'
    },
    'el-nino-perdido': {
      audio: `${musicPath}El-nino-perdido.mp3`,
      audioTitle: 'El niño perdido',
      autor: 'Villancico muy antiguo que me cantaba mi abuela allá por los años 60 del siglo XX.',
      format: 'Duración: 3:25',
      image: `${imagePath}fondo.png`,
      imageAlt: 'Imagen del archivo cultural de Jarandilla',
      imageCaption: 'Archivo cultural de Jarandilla',
      contextImage: `${imagePath}Ermita.png`,
      contextImageAlt: 'Ermita de Jarandilla',
      contextImageCaption: 'Jarandilla de la Vera'
    },
    'esta-noche-es-noche-buena': {
      audio: `${musicPath}Está noche es noche buena.mp3`,
      audioTitle: 'Esta noche es noche buena',
      autor: 'Autoría y procedencia pendientes de confirmar.',
      format: 'Villancico tradicional de Jarandilla',
      image: `${imagePath}fondo.png`,
      imageAlt: 'Imagen del archivo cultural de Jarandilla',
      imageCaption: 'Archivo cultural de Jarandilla',
      contextImage: `${imagePath}Ermita.png`,
      contextImageAlt: 'Ermita de Jarandilla',
      contextImageCaption: 'Jarandilla de la Vera'
    },
    'villancico-jarandillano': {
      audio: `${musicPath}villancico jarandillano.mp3`,
      audioTitle: 'Villancico Jarandillano',
      autor: 'Autoría pendiente de confirmar.',
      format: 'Villancico tradicional de Jarandilla',
      image: `${imagePath}fondo.png`,
      imageAlt: 'Imagen del archivo cultural de Jarandilla',
      imageCaption: 'Archivo cultural de Jarandilla',
      contextImage: `${imagePath}Ermita.png`,
      contextImageAlt: 'Ermita de Jarandilla',
      contextImageCaption: 'Jarandilla de la Vera'
    }
  };
  const recordings = [{
    id: 'romance-estripaterrones',
    title: 'Romance del Estripaterrones Verato',
    type: 'Romance musical',
    audio: `${musicPath}Romance  del Estripaterrones Verato.mp3`,
    audioTitle: 'Romance del Estripaterrones Verato',
    format: 'Duración: 9:07',
    attribution: 'Datos de procedencia, pendientes de documentación.',
    text: null
  }];
  const poems = [{
    title: 'Qué bonita es la vida',
    author: 'Hilario Martínez Morales',
    text: 'Qué bonita es la vida cuando hay que reír,\nqué bonita ilusión cuando ves el sol salir,\nasomado a tu ventana en esa mañana de abril.'
  }, {
    title: 'Poema de los Escobazos',
    author: 'Hilario Martínez Morales',
    history: 'Breve historia de los ESCOBAZOS. Fiesta "ÚNICA" en el mundo, que se viene celebrando ininterrumpidamente en Jarandilla de la Vera desde hace casi dos siglos el día 7 de diciembre, y que a principios del siglo XX se la conocía como: «La Procesión de los Burros».',
    text: 'siete de diciembre nueve de la noche\nson toda jarandilla canta encendiendo un escobon\nPara alumbrar a la Virgen de la Concepcion.\nnoche de fuego y pasion\ny en mis manos un escobon que arde en mi corazon\ndel tamboril el ritmo y el son\ny de mis labios la cancion para gritar con emocion\nviva la Vigen de la Concepcion\nde caballerias la procesion\ny yo rodando como un troncon\nhasta llegar al charcon de bodegas y pitarras\nantes de la procesion de la sarten y la cuchara\nsale el dindon y del caldero el rentinton\ndonde se hacen las migas con pimenton.'
  }];
  const publications = [{
    title: 'Lazos de Historia y Poesía',
    image: `${imagePath}Lazos de historia y poesia.jpg`,
    width: 618,
    height: 865
  }, {
    title: 'La Jarandillana Fiesta de los Escobazos. Día 7 de diciembre',
    image: `${imagePath}La jarandillana Fiesta de las Escobas.png`,
    width: 1070,
    height: 1470
  }, {
    title: 'El Paraíso de Hilario',
    image: `${imagePath}portada_el_paraiso_de_hilario.jpg`,
    width: 887,
    height: 1262
  }];
  const imageCredit = 'Ilustración artística; no es una fotografía documental.';
  const cards = document.querySelector('#cards');
  const search = document.querySelector('#search');
  const empty = document.querySelector('#empty');
  const poetryList = document.querySelector('#poetry-list');
  const publicationList = document.querySelector('#publications-list');
  const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
  const relativeUrl = value => encodeURI(value);
  const mimeTypes = { mp3: 'audio/mpeg', mp4: 'audio/mp4', wav: 'audio/wav' };

  for (const work of obras) {
    if (work.id === 'rogativa') {
      work.titulo = 'El milagro de la lluvia, Rogativa al Santo Cristo de la Caridad de Jarandilla';
    }
    const media = audioWorks[work.id];
    if (media) Object.assign(work, media);
    work.mediaType = 'Canción tradicional';
  }
  for (const [id, media] of Object.entries(audioWorks)) {
    if (obras.some(work => work.id === id)) continue;
    obras.push({
      id,
      tipo: 'cancion',
      titulo: media.audioTitle,
      subtitulo: 'Canción de Hilario Martínez Morales',
      texto: '',
      ...media
    });
  }

  function renderLyrics(text) {
    return text.split(/\n{2,}/).map(stanza =>
      `<p>${stanza.split('\n').map(escapeHtml).join('<br>')}</p>`
    ).join('');
  }

  function renderArtwork(src, alt, caption, className = 'work-art') {
    return `<figure class="${className}">
      <img src="${escapeHtml(relativeUrl(src))}" alt="${escapeHtml(alt)}" loading="lazy">
      <figcaption>${escapeHtml(caption)}<span>${imageCredit}</span></figcaption>
    </figure>`;
  }

  function renderPlayer(audio, title, format = '') {
    const extension = audio.split('.').pop().toLowerCase();
    const mime = mimeTypes[extension];
    const path = relativeUrl(audio);
    const notes = format ? `<span class="audio-format">${escapeHtml(format)}</span>` : '';
    return `<div class="recording">
      <span class="recording-label">Grabación original</span>
      <audio controls preload="none" aria-label="Escuchar ${escapeHtml(title)}">
        <source src="${escapeHtml(path)}"${mime ? ` type="${mime}"` : ''}>
        Tu navegador no puede reproducir este archivo de audio.
      </audio>
      ${notes}
      <a class="download-link" href="${escapeHtml(path)}" download>Descargar audio</a>
    </div>`;
  }

  function renderSong(work) {
    const title = work.titulo;
    const artwork = renderArtwork(
      work.image || `${imagePath}fondo.png`,
      work.imageAlt || 'Imagen del archivo cultural de Jarandilla',
      work.imageCaption || 'Archivo cultural de Jarandilla'
    );
    const context = renderArtwork(
      work.contextImage || `${imagePath}Ermita.png`,
      work.contextImageAlt || 'Ermita de Jarandilla',
      work.contextImageCaption || 'Jarandilla de la Vera',
      'context-art'
    );
    const lyrics = work.texto
      ? `<div class="lyrics song-lyrics" lang="es">${renderLyrics(work.texto)}</div>`
      : '<p class="transcription-note">Letra pendiente de transcripción.</p>';
    const recording = work.audio
      ? renderPlayer(work.audio, work.audioTitle, work.format)
      : '<div class="recording"><span class="recording-label">Grabación pendiente</span><p class="transcription-note">El archivo de audio aún no se ha incorporado.</p></div>';
    const copyButton = work.texto
      ? `<button class="copy-btn" type="button" data-copy="${escapeHtml(work.id)}">Copiar letra</button>
        <span class="copy-status" role="status" aria-live="polite"></span>`
      : '';
    const history = work.history
      ? `<aside class="work-history"><h4>Breve historia</h4><p>${escapeHtml(work.history)}</p></aside>`
      : '';
    const note = work.note
      ? `<aside class="work-history work-note"><h4>Nota</h4><p>${escapeHtml(work.note)}</p></aside>`
      : '';
    return `<article class="work song-work" id="${escapeHtml(work.id)}">
      <div class="song-visual">${artwork}${context}</div>
      <div class="work-body">
        <div class="work-type">${escapeHtml(work.etiqueta || 'Canción tradicional')}</div>
        <h3>${escapeHtml(title)}</h3>
        <p class="work-attribution">${escapeHtml(work.autor)}</p>
        ${history}
        ${note}
        ${lyrics}
        ${recording}
        ${copyButton}
      </div>
    </article>`;
  }

  function renderRecording(recording) {
    return `<article class="work recording-work" id="${escapeHtml(recording.id)}">
      <div class="recording-heading">
        <div class="work-type">${escapeHtml(recording.type)}</div>
        <h3>${escapeHtml(recording.title)}</h3>
        <p>${escapeHtml(recording.attribution)}</p>
      </div>
      <div class="recording-detail">
        ${renderPlayer(recording.audio, recording.audioTitle, recording.format)}
        <p class="transcription-note">Transcripción pendiente</p>
      </div>
    </article>`;
  }

  function renderSongs() {
    const term = search.value.toLocaleLowerCase('es').trim();
    const filter = document.querySelector('.filter.active')?.dataset.filter || 'todos';
    const matchingWorks = obras.filter(work =>
      (filter === 'todos' || filter === 'cancion') &&
      [work.titulo, work.subtitulo, work.texto, work.autor].join(' ').toLocaleLowerCase('es').includes(term)
    );
    cards.innerHTML = matchingWorks.map(renderSong).join('');
    empty.hidden = matchingWorks.length > 0;
    empty.style.display = matchingWorks.length ? 'none' : 'block';
    bindCopyButtons(matchingWorks);
  }

  function bindCopyButtons(works) {
    cards.querySelectorAll('[data-copy]').forEach(button => {
      button.addEventListener('click', async () => {
        const work = works.find(item => item.id === button.dataset.copy);
        const status = button.nextElementSibling;
        const text = `${work.titulo}\n\n${work.texto}`;
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
          } else {
            const field = document.createElement('textarea');
            field.value = text;
            field.setAttribute('readonly', '');
            field.style.position = 'fixed';
            field.style.opacity = '0';
            document.body.append(field);
            field.select();
            const copied = document.execCommand('copy');
            field.remove();
            if (!copied) throw new Error('El navegador no permitió copiar el texto.');
          }
          status.textContent = 'Letra copiada.';
          status.removeAttribute('data-error');
        } catch {
          status.textContent = 'No se pudo copiar. Selecciona y copia la letra manualmente.';
          status.dataset.error = 'true';
        }
      });
    });
  }

  function renderPoem(poem) {
    return `<article class="work poem-work">
      <div class="poem-heading">
        <div class="work-type">Poema</div>
        <h3>${escapeHtml(poem.title)}</h3>
        <p>${escapeHtml(poem.author)}</p>
        ${poem.history ? `<div class="poem-history"><strong>Breve historia de los ESCOBAZOS</strong>${escapeHtml(poem.history.replace(/^Breve historia de los ESCOBAZOS\.?\s*/, ''))}</div>` : ''}
      </div>
      <div class="poem-text" lang="es">${escapeHtml(poem.text).replace(/\n/g, '<br>')}</div>
    </article>`;
  }

  function renderPoetry() {
    const foundRomance = recordings.filter(recording => recording.type === 'Romance musical');
    poetryList.innerHTML = `${poems.map(renderPoem).join('')}${foundRomance.map(renderRecording).join('')}`;
  }

  function renderPublications() {
    publicationList.innerHTML = publications.map((publication, index) => `
      <article class="publication-entry" style="--cover-image:url('${escapeHtml(relativeUrl(publication.image))}')">
        <figure class="publication-cover">
          <img src="${escapeHtml(relativeUrl(publication.image))}" alt="Portada de ${escapeHtml(publication.title)}" width="${publication.width}" height="${publication.height}" loading="lazy">
        </figure>
        <div class="publication-details">
          <span class="publication-number">Libro ${String(index + 1).padStart(2, '0')}</span>
          <h3>${escapeHtml(publication.title)}</h3>
          <p class="publication-author">Hilario Martínez Morales</p>
        </div>
      </article>`).join('');
  }

  document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', renderSongs));
  search.addEventListener('input', renderSongs);

  document.addEventListener('play', event => {
    if (event.target instanceof HTMLMediaElement && event.target.tagName === 'AUDIO') {
      document.querySelectorAll('audio').forEach(audio => {
        if (audio !== event.target) audio.pause();
      });
    }
  }, true);

  renderSongs();
  renderPoetry();
  renderPublications();
})();
