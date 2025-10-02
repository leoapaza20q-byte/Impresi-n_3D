// --- Resaltar enlace activo del menú según scroll ---
const navLinks = document.querySelectorAll('.nav-link');
const sections = ['inicio', 'servicios', 'marketplace', 'nosotros', 'contacto'].map(id => document.getElementById(id));

window.addEventListener('scroll', () => {
	let current = '';
	for (const section of sections) {
		if (section && window.scrollY >= section.offsetTop - 80) {
			current = section.id;
		}
	}
	navLinks.forEach(link => {
		link.classList.remove('active');
		if (link.getAttribute('href') === '#' + current) {
			link.classList.add('active');
		}
	});
	// Animar cabecera al hacer scroll
	const header = document.querySelector('.main-header');
	if (window.scrollY > 30) {
		header.style.boxShadow = '0 8px 32px 0 rgba(0,0,0,0.22)';
		header.style.background = 'rgba(20, 20, 30, 0.82)';
	} else {
		header.style.boxShadow = '';
		header.style.background = '';
	}
});

// --- Fondo de partículas mejorado y gradiente animado ---
const canvas = document.getElementById('particles-bg');
const ctx = canvas.getContext('2d');
let width = window.innerWidth;
let height = window.innerHeight;
canvas.width = width;
canvas.height = height;

// Paleta de colores para partículas y fondo
const colors = [
	'#1e3c72', '#2a5298', '#ff512f', '#dd2476', '#24c6dc', '#5433ff', '#20e2d7', '#f7971e', '#ffd200', '#f953c6'
];

// Partículas con color y tamaño variable
const PARTICLE_COUNT = 100;
const particles = [];
for (let i = 0; i < PARTICLE_COUNT; i++) {
	const color = colors[Math.floor(Math.random() * colors.length)];
	particles.push({
		x: Math.random() * width,
		y: Math.random() * height,
		r: Math.random() * 2.5 + 1.5,
		dx: (Math.random() - 0.5) * 0.8,
		dy: (Math.random() - 0.5) * 0.8,
		color: color,
		alpha: Math.random() * 0.5 + 0.5
	});
}

// Gradiente animado de fondo
let gradStep = 0;
function animateBackground() {
	gradStep += 0.01;
	const idx1 = Math.floor(gradStep) % colors.length;
	const idx2 = (idx1 + 1) % colors.length;
	const percent = gradStep % 1;
	// Interpolación de color simple
	function lerpColor(a, b, t) {
		const ah = parseInt(a.replace('#', ''), 16),
			bh = parseInt(b.replace('#', ''), 16);
		const ar = (ah >> 16) & 0xff, ag = (ah >> 8) & 0xff, ab = ah & 0xff;
		const br = (bh >> 16) & 0xff, bg = (bh >> 8) & 0xff, bb = bh & 0xff;
		const rr = Math.round(ar + (br - ar) * t);
		const rg = Math.round(ag + (bg - ag) * t);
		const rb = Math.round(ab + (bb - ab) * t);
		return `rgb(${rr},${rg},${rb})`;
	}
	const c1 = lerpColor(colors[idx1], colors[idx2], percent);
	const c2 = lerpColor(colors[idx2], colors[(idx2+1)%colors.length], percent);
	document.body.style.background = `linear-gradient(120deg, ${c1}, ${c2})`;
}

// Dibujar partículas y líneas entre cercanas
function drawParticles() {
	ctx.clearRect(0, 0, width, height);
	// Líneas entre partículas cercanas
	for (let i = 0; i < particles.length; i++) {
		for (let j = i + 1; j < particles.length; j++) {
			const p1 = particles[i], p2 = particles[j];
			const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
			if (dist < 100) {
				ctx.save();
				ctx.globalAlpha = 0.15 * (1 - dist / 100);
				ctx.strokeStyle = p1.color;
				ctx.beginPath();
				ctx.moveTo(p1.x, p1.y);
				ctx.lineTo(p2.x, p2.y);
				ctx.stroke();
				ctx.restore();
			}
		}
	}
	// Partículas
	for (const p of particles) {
		ctx.save();
		ctx.globalAlpha = p.alpha;
		ctx.shadowColor = p.color;
		ctx.shadowBlur = 8;
		ctx.beginPath();
		ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
		ctx.fillStyle = p.color;
		ctx.fill();
		ctx.restore();
		p.x += p.dx;
		p.y += p.dy;
		if (p.x < 0 || p.x > width) p.dx *= -1;
		if (p.y < 0 || p.y > height) p.dy *= -1;
	}
}

function animate() {
	animateBackground();
	drawParticles();
	requestAnimationFrame(animate);
}

animate();

// Ajustar tamaño del canvas al redimensionar
window.addEventListener('resize', () => {
	width = window.innerWidth;
	height = window.innerHeight;
	canvas.width = width;
	canvas.height = height;
});

