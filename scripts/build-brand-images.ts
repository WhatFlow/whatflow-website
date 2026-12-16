import { portraits } from "../src/components/site/portraits";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { stories } from "../src/components/landing/hero-stories";

const output = "public/brand/optimized";

async function build() {
	await mkdir(output, { recursive: true });
	const logo = sharp("public/brand/whatflow-logo.png");
	await logo.clone().resize(192).webp({ lossless: true }).toFile(`${output}/logo.webp`);
	await logo.clone().resize(48).png().toFile(`${output}/icon.png`);

	await logo.clone().resize(120).webp({ lossless: true }).toFile(`${output}/nav.webp`);

	// Preserve the full composition and CSS positioning of the smaller homepage photos.
	for (const [name, width] of Object.entries({
		"chat-order": 420, "chat-arrival": 420, "chat-shipping": 420, "chat-stock": 420,
		"red-trainers": 540, "studio-audio": 540, "white-tee": 540, "leather-sneakers": 540,
		florist: 1040, studio: 1120,
	})) {
		const source = await readFile(`public/brand/stories/${name}.webp`);
		const photo = await sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
		await writeFile(`${output}/${name}-inline.webp`, photo.length < source.length ? photo : source);
	}

	// Match the 1.08 aspect ratio of the public page portraits at phone pixel density.
	for (const name of portraits) {
		const source = await readFile(`public/brand/stories/${name}.webp`);
		const mobile = await sharp(source).resize(756, 700, { withoutEnlargement: true })
			.webp({ quality: 77 }).toBuffer();
		await writeFile(`${output}/${name}-mobile.webp`, mobile.length < source.length ? mobile : source);
	}

	// The two collage frames are portrait crops. Drop the invisible sides of wide photos.
	for (const story of stories) {
		for (const name of [story.photo, story.companion]) {
			const source = await readFile(`public/brand/stories/${name}.webp`);
			const { width, height } = await sharp(source).metadata();
			const crop = Math.min(width, Math.round(height * 1.1));
			for (const size of [540, 960]) {
				const photo = await sharp(source)
					.extract({ left: Math.floor((width - crop) / 2), top: 0, width: crop, height })
					.resize({ height: size, withoutEnlargement: true })
					.webp({ quality: 80 })
					.toBuffer();
				await writeFile(`${output}/${name}-${size}.webp`, photo.length < source.length ? photo : source);
			}
		}
		const product = await readFile(`public/brand/stories/${story.image}.webp`);
		const thumb = await sharp(product).resize(174, 174, { withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
		await writeFile(`${output}/${story.image}-thumb.webp`, thumb.length < product.length ? thumb : product);
	}
}

build().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
