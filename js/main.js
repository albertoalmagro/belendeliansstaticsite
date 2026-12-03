// El Belén de Lians — comportamiento compartido del prototipo
// Progresivo: cada pieza funciona sin JS (son enlaces #ancla reales);
// JS solo añade el resaltado sincronizado y el menú móvil.

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Menú móvil ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const links  = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => links.classList.remove('is-open'))
    );
  }

  /* ---------- Sincronía marcador numerado <-> nota de texto ----------
     Cada .hotspot tiene href="#nota-N" y cada nota <li id="nota-N">.
     Al pulsar cualquiera de los dos, resaltamos ambos con .is-active. */
  const hotspots = document.querySelectorAll('.hotspot, .scene-pin');
  const clearActive = () => {
    document.querySelectorAll('.is-active').forEach(el => el.classList.remove('is-active'));
  };
  hotspots.forEach(h => {
    h.addEventListener('click', () => {
      clearActive();
      h.classList.add('is-active');
      const id = h.getAttribute('href')?.replace('#', '');
      const note = id && document.getElementById(id);
      if (note) note.classList.add('is-active');
    });
  });
  document.querySelectorAll('.hotspot-notes li[id]').forEach(li => {
    li.addEventListener('click', () => {
      clearActive();
      li.classList.add('is-active');
      const dot = document.querySelector(`.hotspot[href="#${li.id}"]`);
      if (dot) dot.classList.add('is-active');
    });
  });

  /* ---------- Pestañas (Guía Audiovisual, y sub-pestañas anidadas del Ciclo continuo) ---------- */
  const tabButtons = document.querySelectorAll('.tabs [role="tab"]');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tablist = btn.closest('.tabs');
      const group = tablist.parentElement;
      const panelId = btn.getAttribute('aria-controls');
      tablist.querySelectorAll('[role="tab"]').forEach(b => b.setAttribute('aria-selected', 'false'));
      group.querySelectorAll(':scope > [role="tabpanel"]').forEach(p => p.hidden = true);
      btn.setAttribute('aria-selected', 'true');
      const panel = document.getElementById(panelId);
      if (panel) panel.hidden = false;
    });
  });
});
