document.addEventListener('DOMContentLoaded', () => {
  const status = document.getElementById('status');
  const resetBtn = document.getElementById('reset');

  const cards = {
    ev1: document.getElementById('ev1'),
    ev2: document.getElementById('ev2'),
    ev3: document.getElementById('ev3'),
    ev4: document.getElementById('ev4'),
    ev5: document.getElementById('ev5'),
    ev6: document.getElementById('ev6'),
    ev7: document.getElementById('ev7'),
    ev8: document.getElementById('ev8'),
    ev9: document.getElementById('ev9'),
  };

  const outs = {
    1: document.getElementById('out1'),
    2: document.getElementById('out2'),
    3: document.getElementById('out3'),
    4: document.getElementById('out4'),
    5: document.getElementById('out5'),
    6: document.getElementById('out6'),
    7: document.getElementById('out7'),
    8: document.getElementById('out8'),
    9: document.getElementById('out9'),
  };

  const in5 = document.getElementById('in5');
  const in6 = document.getElementById('in6');
  const in7 = document.getElementById('in7');
  const in8 = document.getElementById('in8');

  function flash(el, ms = 1200) {
    el.classList.add('active');
    window.clearTimeout(el._t);
    el._t = window.setTimeout(() => el.classList.remove('active'), ms);
  }

  function setMsg(i, msg) {
    outs[i].textContent = msg;
    status.textContent = msg;
  }

  // 1) click
  cards.ev1.addEventListener('click', () => {
    flash(cards.ev1);
    setMsg(1, 'Click: activado en panel 1');
  });

  // 2) dblclick
  cards.ev2.addEventListener('dblclick', () => {
    flash(cards.ev2);
    setMsg(2, 'Dblclick: activado en panel 2');
  });

  // 3) mouseover
  cards.ev3.addEventListener('mouseover', () => {
    flash(cards.ev3);
    setMsg(3, 'Mouseover: activado en panel 3');
  });

  // 4) mouseout
  cards.ev4.addEventListener('mouseout', () => {
    flash(cards.ev4);
    setMsg(4, 'Mouseout: activado en panel 4');
  });

  // 5) keydown
  in5.addEventListener('keydown', (e) => {
    flash(cards.ev5);
    setMsg(5, `Keydown: tecla "${e.key}" (panel 5)`);
  });

  // 6) keyup
  in6.addEventListener('keyup', (e) => {
    flash(cards.ev6);
    setMsg(6, `Keyup: tecla "${e.key}" (panel 6)`);
  });

  // 7) focus
  in7.addEventListener('focus', () => {
    flash(cards.ev7);
    setMsg(7, 'Focus: activado en panel 7');
  });

  // 8) blur
  in8.addEventListener('blur', () => {
    flash(cards.ev8);
    setMsg(8, 'Blur: activado en panel 8');
  });

  // 9) wheel (rueda del mouse) - EXTRA
  let wheelColors = ['#a8dadc', '#f4e5b1', '#ffd7ba', '#b8e0d2', '#d4c5e2', '#f2c1c1'];
  let wheelIndex = 0;
  
  cards.ev9.addEventListener('wheel', (e) => {
    e.preventDefault();
    flash(cards.ev9);
    wheelIndex = (wheelIndex + 1) % wheelColors.length;
    cards.ev9.style.background = wheelColors[wheelIndex];
    const dir = e.deltaY > 0 ? 'abajo' : 'arriba';
    setMsg(9, `Wheel: scroll ${dir}, color cambió (panel 9)`);
  });

  // Accesibilidad: Enter en paneles con tabindex
  ['ev1','ev2','ev3','ev4','ev9'].forEach((id) => {
    cards[id].addEventListener('keydown', (e) => {
      if (e.key === 'Enter') cards[id].click?.();
    });
  });

  // Botón reiniciar
  resetBtn.addEventListener('click', () => {
    Object.values(cards).forEach(c => c.classList.remove('active'));
    Object.values(outs).forEach(o => (o.textContent = 'Estado: listo'));
    status.textContent = 'Listo para interactuar';
    in5.value = ''; in6.value = ''; in7.value = ''; in8.value = '';
    cards.ev9.style.background = ''; // Resetea color panel 9
    wheelIndex = 0;
  });
});
