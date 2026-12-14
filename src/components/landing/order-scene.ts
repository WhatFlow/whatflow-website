import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export function mountScene(canvas: HTMLCanvasElement) {
	const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
	const scene = new T.Scene();
	const camera = new T.OrthographicCamera(-3, 3, 3, -3, 0.1, 30);
	camera.position.z = 10;
	const studio = new RoomEnvironment();
	const generator = new T.PMREMGenerator(renderer);
	const environment = generator.fromScene(studio, 0.04);
	studio.dispose();
	generator.dispose();
	scene.environment = environment.texture;
	scene.environmentIntensity = 0.48;
	const key = new T.DirectionalLight(0xfff9ee, 1.65);
	key.position.set(-4, 6, 4);
	scene.add(key);

	function group(x = 0, y = 0, z = 0) {
		const object = new T.Group();
		object.position.set(x, y, z);
		scene.add(object);
		return object;
	}
	function material(color: number, roughness = 0.32) {
		return new T.MeshStandardMaterial({ color, roughness });
	}
	const green = material(0x00ce60);
	const ink = material(0x112923);
	const white = material(0xfffefa);
	const gold = material(0xffb600, 0.24);
	function mesh(parent: T.Group, geometry: T.BufferGeometry, surface: T.Material, x = 0, y = 0, z = 0) {
		const object = new T.Mesh(geometry, surface);
		object.position.set(x, y, z);
		parent.add(object);
		return object;
	}
	function box(
		parent: T.Group,
		surface: T.Material,
		w: number,
		h: number,
		d: number,
		radius: number,
		x = 0,
		y = 0,
		z = 0,
	) {
		return mesh(parent, new RoundedBoxGeometry(w, h, d, 4, radius), surface, x, y, z);
	}
	function badge(shape: T.Shape, bevel: number) {
		return new T.ExtrudeGeometry(shape, {
			curveSegments: 32,
			depth: 0.12,
			bevelSegments: 6,
			bevelThickness: bevel,
			bevelSize: bevel,
		});
	}

	const chat = new T.Shape();
	chat.moveTo(-0.54, -0.44);
	chat.lineTo(-0.64, -0.72);
	chat.lineTo(-0.18, -0.53);
	chat.bezierCurveTo(1.19, -0.64, 1.15, 0.58, 0, 0.58);
	chat.bezierCurveTo(-0.96, 0.58, -1.12, -0.19, -0.54, -0.44);
	const love = new T.Shape();
	love.moveTo(0, -0.4);
	love.bezierCurveTo(-1, 0.21, -0.32, 0.72, 0, 0.3);
	love.bezierCurveTo(0.32, 0.72, 1, 0.21, 0, -0.4);
	const pink = material(0xff5179, 0.23);
	const sphere = new T.SphereGeometry(1, 32, 24);
	function ball(parent: T.Group, color: T.Material, x: number, y: number, z: number, w: number, h = w, d = w) {
		const part = mesh(parent, sphere, color, x, y, z);
		part.scale.set(w, h, d);
		return part;
	}
	function bubble(parent: T.Group, x: number, y: number, z: number, size: number) {
		const piece = new T.Group();
		parent.add(piece);
		piece.position.set(x, y, z);
		piece.scale.setScalar(size);
		mesh(piece, badge(chat, 0.075), white);
		const dots = [-0.34, 0, 0.34].map((x) => ball(piece, green, x, 0, 0.21, 0.115));
		return (t: number) =>
			dots.forEach((dot, i) => (dot.position.y = 0.16 * Math.pow(Math.max(0, Math.sin(t * 3 - i * 0.85)), 5)));
	}

	function shoppingBag() {
		const bag = group(0, -0.28);
		const body = box(bag, green, 3.12, 2.68, 1.36, 0.2);
		// Taper the top like folded paper.
		const positions = body.geometry.attributes.position;
		for (let i = 0; i < positions.count; i++) {
			positions.setX(i, positions.getX(i) * (1 - 0.055 * positions.getY(i)));
		}
		body.geometry.computeVertexNormals();
		box(bag, material(0x035937), 2.55, 0.035, 0.97, 0.017, 0, 1.34);
		const arch = new T.CubicBezierCurve3(
			new T.Vector3(-0.73, 1.32, 0),
			new T.Vector3(-0.73, 2.89, 0),
			new T.Vector3(0.73, 2.89, 0),
			new T.Vector3(0.73, 1.32, 0),
		);
		for (const z of [-0.45, 0.45]) {
			mesh(bag, new T.TubeGeometry(arch, 48, 0.105, 16), ink, 0, 0, z);
			for (const x of [-0.73, 0.73]) mesh(bag, new T.CylinderGeometry(0.15, 0.16, 0.09, 32), gold, x, 1.36, z);
		}

		const type = bubble(bag, 0, -0.03, 0.75, 1);
		const parcel = group(1.63, -1.43, 2);
		box(parcel, material(0xe69b51), 1.45, 1.26, 1.34, 0.095);
		box(parcel, material(0xffcf85), 0.38, 1.28, 1.36, 0.05);
		box(parcel, white, 0.43, 0.29, 0.03, 0.015, -0.39, -0.22, 0.68);
		for (let i = 0; i < 9; i++)
			box(parcel, ink, i % 3 === 0 ? 0.035 : 0.015, 0.16, 0.01, 0.003, -0.55 + i * 0.04, -0.22, 0.7);

		const heart = group(-1.94, 1.35, 2);
		mesh(heart, badge(love, 0.12), pink);

		return (t: number, p: T.Vector2) => {
			bag.position.y = -0.28 + 0.11 * Math.sin(t * 1.1);
			bag.rotation.set(0.26 + p.y * 0.25, -0.39 + Math.sin(t * 0.8) * 0.12 + p.x * 0.45, -0.13 + 0.045 * Math.cos(t));
			parcel.position.y = -1.43 + 0.15 * Math.sin(t * 1.4 + 2);
			parcel.rotation.set(0.42, 0.55 + 0.2 * Math.cos(t) + p.x * 0.5, 0.16);
			heart.position.y = 1.35 + 0.14 * Math.sin(t * 1.6);
			heart.rotation.set(0.2, -0.28 + 0.3 * Math.sin(t), 0.3);

			type(t);
		};
	}
	const animate = shoppingBag();
	const star = new T.Shape();
	star.moveTo(0, 0.4);
	star.quadraticCurveTo(0.06, 0.08, 0.32, 0);
	star.quadraticCurveTo(0.06, -0.08, 0, -0.4);
	star.quadraticCurveTo(-0.06, -0.08, -0.32, 0);
	star.quadraticCurveTo(-0.06, 0.08, 0, 0.4);
	const accents = [
		[2.28, 0.6, 1],
		[-2.32, -0.98, 0.73],
		[1.83, 1.04, 0.44],
	];
	const stars = accents.map(([x, y, size]) => {
		const spark = group(x, y, 1);
		mesh(spark, badge(star, 0.035), gold);
		spark.scale.setScalar(size);
		return spark;
	});

	const shade = document.createElement("canvas");
	shade.width = shade.height = 128;
	const ctx = shade.getContext("2d")!;
	const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
	gradient.addColorStop(0, "rgba(43,55,28,0.25)");
	gradient.addColorStop(1, "rgba(43,55,28,0)");
	ctx.fillStyle = gradient;
	ctx.fillRect(0, 0, 128, 128);
	const texture = new T.CanvasTexture(shade);
	const shadow = new T.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false });
	mesh(group(0, -2.55, -2), new T.PlaneGeometry(4.6, 0.73), shadow);

	const pointer = new T.Vector2();
	const target = new T.Vector2();
	const fine = matchMedia("(hover: hover) and (pointer: fine)");
	function move(event: PointerEvent) {
		if (!fine.matches) return;
		target.set(event.clientX / innerWidth - 0.5, event.clientY / innerHeight - 0.5);
	}
	let elapsed = 0;
	let last = 0;
	let frame = 0;
	let visible = false;
	function draw(now: number) {
		const dt = Math.min((now - last) / 1000, 0.05);
		last = now;
		elapsed += dt;
		const t = elapsed;
		pointer.lerp(target, 1 - Math.exp(-5 * dt));
		animate(t, pointer);
		stars.forEach((spark, i) => spark.rotation.set(0.12, 0.48 * Math.sin(t * 2 + i), 0.23 * Math.cos(t + i)));
		shadow.opacity = 0.8 - 0.17 * Math.sin(t * 1.1);
		renderer.render(scene, camera);
		if (!canvas.dataset.ready) canvas.dataset.ready = "true";
		frame = requestAnimationFrame(draw);
	}
	function sync() {
		cancelAnimationFrame(frame);
		if (visible && !document.hidden) frame = requestAnimationFrame(draw);
	}
	const observer = new IntersectionObserver(([entry]) => {
		visible = entry.isIntersecting;
		sync();
	});
	const resize = new ResizeObserver(() => {
		const size = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2));
		if (size) renderer.setSize(size, size, false);
	});
	resize.observe(canvas);
	observer.observe(canvas);
	document.addEventListener("visibilitychange", sync);
	window.addEventListener("pointermove", move);
	return () => {
		cancelAnimationFrame(frame);
		observer.disconnect();
		resize.disconnect();
		document.removeEventListener("visibilitychange", sync);
		window.removeEventListener("pointermove", move);
		delete canvas.dataset.ready;
		renderer.clear();
		scene.traverse((object) => {
			if (object instanceof T.Mesh) {
				object.geometry.dispose();
				object.material.map?.dispose();
				object.material.dispose();
			}
		});

		environment.dispose();
		renderer.dispose();
	};
}
