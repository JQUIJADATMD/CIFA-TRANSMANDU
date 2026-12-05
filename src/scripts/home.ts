import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(MotionPathPlugin, ScrollTrigger);

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const header = document.querySelector<HTMLElement>(".site-header");

if (header) {
	let lastDirectionY = window.scrollY;
	let scrollUpdatePending = false;
	let headerHeight = 96;
	const headerSizeObserver = new ResizeObserver(([entry]) => {
		headerHeight = entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height;
	});

	headerSizeObserver.observe(header);

	window.addEventListener(
		"scroll",
		() => {
			if (scrollUpdatePending) return;
			scrollUpdatePending = true;

			window.requestAnimationFrame(() => {
				const currentY = window.scrollY;
				const directionDelta = currentY - lastDirectionY;

				if (currentY <= headerHeight) {
					header.classList.remove("is-hidden");
					lastDirectionY = currentY;
				} else if (Math.abs(directionDelta) >= 8) {
					header.classList.toggle("is-hidden", directionDelta > 0);
					lastDirectionY = currentY;
				}

				scrollUpdatePending = false;
			});
		},
		{ passive: true },
	);
}

if (!prefersReducedMotion) {
	gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
		gsap.fromTo(
			element,
			{ autoAlpha: 0, y: 24 },
			{
				autoAlpha: 1,
				y: 0,
				duration: 0.7,
				ease: "power2.out",
				scrollTrigger: {
					trigger: element,
					start: "top 88%",
					once: true,
				},
			},
		);
	});

	gsap.fromTo(
		".mission-vision-heading",
		{ autoAlpha: 0, y: 20, scale: 0.88 },
		{
			autoAlpha: 1,
			y: 0,
			scale: 1,
			duration: 0.8,
			ease: "power3.out",
			scrollTrigger: {
				trigger: "#mision-vision",
				start: "top 82%",
				once: true,
			},
		},
	);

	gsap.fromTo(
		".mission-vision-card",
		{ autoAlpha: 0, y: 34, scale: 0.9 },
		{
			autoAlpha: 1,
			y: 0,
			scale: 1,
			duration: 0.9,
			stagger: 0.22,
			ease: "power3.out",
			scrollTrigger: {
				trigger: ".mission-vision-grid",
				start: "top 82%",
				once: true,
			},
		},
	);

	gsap.to("#flight-plane", {
		motionPath: {
			path: "#flight-path",
			align: "#flight-path",
			alignOrigin: [0.5, 0.5],
			autoRotate: true,
		},
		ease: "none",
		scrollTrigger: {
			trigger: "#recorrido",
			start: "top 45%",
			end: "bottom 20%",
			scrub: 1.5,
		},
	});

	gsap.to("#hero-flight-path", {
		strokeDashoffset: -48,
		duration: 5.5,
		ease: "none",
		repeat: -1,
	});
}
