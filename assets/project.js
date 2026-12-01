const pairs = {
  abbey: { name: 'Abbey Road', photo: 'An Abbey Road street sign in front of a hedge', style: 'A sun painted in bright orange on white paper', note: 'The lettering survives the broad orange strokes, while the hedge loses much of its texture.' },
  tennis: { name: 'Tennis', photo: 'A tennis player leaning back on a clay court', style: 'An ink drawing of seated figures on pale paper', note: 'Fine drawn lines follow the player’s bent arm and spread into the clay court.' },
  kites: { name: 'Kites', photo: 'Red and blue kites overhead', style: 'A warmly lit figure against a dark ground', note: 'The painting’s deep shadows spread across the sky and the kites retain their angular silhouettes.' },
  interior: { name: 'Interior', photo: 'A sofa beneath framed wall art', style: 'A landscape with horizontal bands of yellow and violet', note: 'Horizontal strokes cross the furniture and turn the gray wall into bands of yellow and violet.' }
};
const methods = { sgr: 'SGR', gatys: 'Gatys-500', adain: 'AdaIN', wct: 'WCT' };
const choices = document.querySelector('.examples');
const select = document.getElementById('method-select');
let active = 'abbey';
function showPair() {
  const pair = pairs[active];
  const method = select.value;
  for (const [id, suffix, alt] of [
    ['content-img', 'content', pair.photo], ['style-img', 'style', pair.style],
    ['output-img', method, methods[method] + ' rendering of the ' + pair.name + ' photograph using the adjacent painting']
  ]) {
    const image = document.getElementById(id);
    image.src = 'assets/' + active + '-' + suffix + '.webp';
    image.alt = alt;
  }
  document.getElementById('output-label').textContent = 'Stylized output';
  document.getElementById('pair-note').textContent = method === 'sgr' ? pair.name + '. ' + pair.note : pair.name + ' rendered with ' + methods[method] + '.';
  for (const button of choices.children) button.setAttribute('aria-pressed', String(button.value === active));
}
for (const [key, pair] of Object.entries(pairs)) {
  const button = document.createElement('button');
  button.type = 'button';
  button.value = key;
  button.textContent = pair.name;
  button.addEventListener('click', () => { active = key; showPair(); });
  choices.append(button);
}
select.addEventListener('change', showPair);
select.hidden = choices.hidden = false;
showPair();
