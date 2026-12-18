'use strict';
// PERSONALIZE HERE: replace captions, dates, and photo paths with your real memories.
const memories = [
  { title: 'Our food date', caption: 'A simple meal, a memory worth keeping.', image: 'photos/memory1.jpg' },
  { title: 'Our concert night', caption: 'The lights, the music, and this moment together.', image: 'photos/memory2.jpg' },
  { title: 'Our adventure', caption: 'Another place, another favorite photo.', image: 'photos/memory3.jpg' }
];
const reasons = [
  ['Your laugh', 'Kahit pagod ako, one laugh from you makes everything feel lighter.'],
  ['Your patience', 'Thank you for understanding me, even when I struggle to explain myself.'],
  ['The little updates', 'Yung random kwento mo about your day? I look forward to those.'],
  ['Your kindness', 'I love how you care, even in the smallest ways.'],
  ['Being myself', 'With you, I never feel like I have to pretend.'],
  ['Simply you', 'Not one perfect reason. Just all the little things that make you, you.']
];
const milestones = [
  { date: 'CHAPTER ONE', title: 'The day we met', text: 'Who knew one hello could turn into something this special?' },
  { date: 'CHAPTER TWO', title: 'Our first real conversation', text: 'Somehow, talking to you became the easiest part of my day.' },
  { date: 'AUGUST 16 · CHAPTER THREE', title: 'August 16 · The day you said yes', text: 'The day you said yes to being my girlfriend. The happiest surprise at Patcakes, babyyy. ♡' },
  { date: 'TODAY & BEYOND', title: 'Our second monthsary', text: 'Still choosing you, and excited for all the chapters ahead.' }
];
const $ = (selector) => document.querySelector(selector);
const enterBtn = $('#enterBtn');
enterBtn.addEventListener('click', () => {
  $('#welcome').hidden = true;
  $('#site').hidden = false;
  document.body.style.overflow = '';
  window.scrollTo(0, 0);
  startHearts();
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});
document.body.style.overflow = 'hidden';
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: .1 });
const menuBtn = $('#menuBtn');
menuBtn.addEventListener('click', () => {
  const open = $('#nav').classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
$('#nav').querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  $('#nav').classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false');
}));
// Photos are written directly into HTML so they display even if JavaScript is unavailable.
const dialog = $('#photoDialog');
document.querySelectorAll('#gallery img').forEach(img => {
  img.closest('.photo-card').addEventListener('click', () => {
    $('#dialogImage').src = img.src;
    $('#dialogImage').alt = img.alt;
    $('#dialogCaption').textContent = img.closest('.photo-card').querySelector('strong').textContent;
    dialog.showModal();
  });
});
$('#closeDialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
reasons.forEach(([title, answer]) => {
  const card = document.createElement('button'); card.type = 'button'; card.className = 'reason-card'; card.setAttribute('aria-pressed', 'false');
  const prompt = document.createElement('span'); prompt.className = 'prompt';
  const icon = document.createElement('span'); icon.className = 'icon'; icon.textContent = '♡';
  const heading = document.createElement('strong'); heading.textContent = title;
  const hint = document.createElement('small'); hint.textContent = 'tap to reveal';
  prompt.append(icon, document.createElement('br'), heading, document.createElement('br'), hint);
  const reveal = document.createElement('span'); reveal.className = 'answer'; reveal.textContent = answer;
  card.append(prompt, reveal);
  card.addEventListener('click', () => { const open = card.classList.toggle('flipped'); card.setAttribute('aria-pressed', String(open)); });
  $('#reasonGrid').append(card);
});
milestones.forEach(item => {
  const card = document.createElement('article'); card.className = 'milestone';
  const date = document.createElement('span'); date.textContent = item.date;
  const title = document.createElement('h3'); title.textContent = item.title;
  const text = document.createElement('p'); text.textContent = item.text;
  card.append(date, title, text); $('#timeline').append(card);
});
const envelope = $('#envelope');
function toggleEnvelope(forceClose = false) {
  const open = forceClose ? false : !envelope.classList.contains('open');
  envelope.classList.toggle('open', open);
  envelope.setAttribute('aria-expanded', String(open));
  envelope.setAttribute('aria-label', open ? 'Close the love note' : 'Open the love note');
  $('#secretMessage').hidden = !open;
  if (open) { burstHearts(); setTimeout(() => $('#secretMessage').scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 150); }
}
envelope.addEventListener('click', () => toggleEnvelope());
$('#againBtn').addEventListener('click', () => { toggleEnvelope(true); envelope.focus(); });
let heartTimer;
function createHeart() {
  const heart = document.createElement('span'); heart.className = 'floating-heart'; heart.textContent = Math.random() > .5 ? '♥' : '♡';
  heart.style.setProperty('--left', `${Math.random() * 100}%`);
  heart.style.setProperty('--size', `${12 + Math.random() * 17}px`);
  heart.style.setProperty('--duration', `${6 + Math.random() * 5}s`);
  $('#hearts').append(heart);
  heart.addEventListener('animationend', () => heart.remove(), { once: true });
}
function startHearts() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || heartTimer) return;
  heartTimer = setInterval(() => { if (!document.hidden) createHeart(); }, 950);
}
function burstHearts() { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) for (let i = 0; i < 12; i++) setTimeout(createHeart, i * 90); }
