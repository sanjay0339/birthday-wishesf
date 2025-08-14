(function(){
  const book = document.getElementById('book');
  const pages = Array.from(document.querySelectorAll('.page'));
  const coverL = document.getElementById('coverL');
  const coverR = document.getElementById('coverR');
  const btnNext = document.getElementById('btnNext');
  const btnPrev = document.getElementById('btnPrev');
  const btnClose = document.getElementById('btnClose');

  const totalSheets = pages.length;
  let sheet = 0;

  function setZ() {
    pages.forEach((p, i) => {
      const idx = Number(p.dataset.idx);
      const z = (idx >= sheet+1) ? (1000 - idx) : idx;
      p.style.zIndex = z;
    });
    coverL.style.zIndex = 1200;
    coverR.style.zIndex = 300;
  }

  function updateCovers() {
    const opened = sheet > 0;
    coverR.style.transform = opened ? 'rotateY(-180deg)' : 'rotateY(0deg)';
    coverL.style.transform = (sheet === totalSheets) ? 'rotateY(-180deg)' : 'rotateY(0deg)';
  }

  function updateButtons() {
    btnPrev.disabled = sheet === 0;
    btnNext.disabled = sheet === totalSheets;
  }

  function goNext() {
    if (sheet >= totalSheets) return;
    sheet++;
    applyState();
  }

  function goPrev() {
    if (sheet <= 0) return;
    sheet--;
    applyState();
  }

  function closeBook() {
    sheet = 0;
    applyState();
  }

  function applyState() {
    pages.forEach((p) => {
      const idx = Number(p.dataset.idx);
      if (idx <= sheet) p.classList.add('flipped');
      else p.classList.remove('flipped');
    });
    setZ();
    updateCovers();
    updateButtons();
  }

  book.addEventListener('click', (e) => {
    const rect = book.getBoundingClientRect();
    const x = e.clientX - rect.left;
    if (x > rect.width/2) goNext(); else goPrev();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goNext();
    else if (e.key === 'ArrowLeft') goPrev();
    else if (e.key.toLowerCase() === 'home') closeBook();
  });

  btnNext.addEventListener('click', (e)=>{ e.stopPropagation(); goNext(); });
  btnPrev.addEventListener('click', (e)=>{ e.stopPropagation(); goPrev(); });
  btnClose.addEventListener('click', (e)=>{ e.stopPropagation(); closeBook(); });

  document.addEventListener('mousedown', (e)=> e.preventDefault());

  setZ(); updateCovers(); updateButtons();
})();
