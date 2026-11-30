import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");

function resolveTwitterUser() {
	if (process.env.TWITTER_USER?.trim()) {
		return process.env.TWITTER_USER.trim().replace(/^@/, "");
	}
	try {
		const profilePath = path.join(projectRoot, "src/config/profileConfig.ts");
		const content = fs.readFileSync(profilePath, "utf8");
		const match = content.match(
			/https?:\/\/(?:x|twitter)\.com\/([A-Za-z0-9_]+)/i,
		);
		if (match?.[1]) {
			return match[1];
		}
	} catch {
		// Fall back to default handle
	}
	return "FascinatingAnon";
}

const TWITTER_USER = resolveTwitterUser();
const REQUEST_TIMEOUT_MS = 15_000;
const BROWSER_UA =
	"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

function buildPngIco(entries) {
	// Standard ICO header (6 bytes) + N directory entries (16 bytes each) wrapping PNG payloads
	const header = Buffer.alloc(6);
	header.writeUInt16LE(0, 0); // Reserved
	header.writeUInt16LE(1, 2); // Type: 1 = ICO
	header.writeUInt16LE(entries.length, 4); // Image count

	let offset = 6 + entries.length * 16;
	const dirEntries = [];
	const payloads = [];

	for (const { size, png } of entries) {
		const entry = Buffer.alloc(16);
		const dim = size >= 256 ? 0 : size;
		entry.writeUInt8(dim, 0); // Width
		entry.writeUInt8(dim, 1); // Height
		entry.writeUInt8(0, 2); // Color palette
		entry.writeUInt8(0, 3); // Reserved
		entry.writeUInt16LE(1, 4); // Color planes
		entry.writeUInt16LE(32, 6); // Bits per pixel
		entry.writeUInt32LE(png.length, 8); // Image data size
		entry.writeUInt32LE(offset, 12); // Offset to image data
		offset += png.length;
		dirEntries.push(entry);
		payloads.push(png);
	}

	return Buffer.concat([header, ...dirEntries, ...payloads]);
}

async function fetchImageIfValid(url, label) {
	const res = await fetch(url, {
		headers: {
			"User-Agent": BROWSER_UA,
			Accept: "image/avif,image/webp,image/png,image/jpeg,image/*,*/*;q=0.8",
		},
		redirect: "follow",
		signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
	});
	if (!res.ok) {
		throw new Error(`${label} returned HTTP ${res.status}`);
	}
	const contentType = res.headers.get("content-type") || "";
	if (contentType && !contentType.toLowerCase().startsWith("image/")) {
		throw new Error(`${label} returned non-image content-type: ${contentType}`);
	}
	const buf = Buffer.from(await res.arrayBuffer());
	if (buf.length <= 500) {
		throw new Error(`${label} returned suspiciously small payload (${buf.length} bytes)`);
	}
	return buf;
}

async function fetchAvatarBuffer() {
	// Strategy 1: api.fxtwitter.com (with brief retry for transient 404/5xx)
	for (let attempt = 1; attempt <= 2; attempt++) {
		try {
			console.log(
				`[Twitter Avatar Sync] Trying api.fxtwitter.com for @${TWITTER_USER} (attempt ${attempt})...`,
			);
			const apiUrl = `https://api.fxtwitter.com/${TWITTER_USER}`;
			const res = await fetch(apiUrl, {
				headers: { "User-Agent": BROWSER_UA },
				signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
			});
			if (res.ok) {
				const data = await res.json();
				const rawUrl = data.user?.avatar_url;
				if (rawUrl) {
					const originalUrl = rawUrl.replace(
						/_(?:normal|bigger|mini|200x200|400x400)(\.[a-z0-9]+)$/i,
						"$1",
					);
					const highResUrl = rawUrl.includes("_normal.")
						? rawUrl.replace("_normal.", "_400x400.")
						: rawUrl.replace("_normal", "_400x400");
					const candidateUrls = [...new Set([originalUrl, highResUrl])];
					for (const candidateUrl of candidateUrls) {
						try {
							console.log(
								`[Twitter Avatar Sync] Downloading from: ${candidateUrl}`,
							);
							return await fetchImageIfValid(candidateUrl, "fxtwitter image");
						} catch (imgErr) {
							console.log(
								`[Twitter Avatar Sync] Candidate ${candidateUrl} failed: ${imgErr.message}`,
							);
						}
					}
					throw new Error("all fxtwitter avatar image URLs failed");
				}
				throw new Error("missing user.avatar_url in fxtwitter response");
			}
			console.log(
				`[Twitter Avatar Sync] fxtwitter attempt ${attempt} returned HTTP ${res.status}`,
			);
		} catch (err) {
			console.log(
				`[Twitter Avatar Sync] fxtwitter attempt ${attempt} failed: ${err.message}`,
			);
		}
		if (attempt < 2) {
			await new Promise((resolve) => setTimeout(resolve, 1000));
		}
	}

	// Strategy 2: unavatar.io with fallback=false so failures don't overwrite with placeholder images
	const fallbacks = [
		`https://unavatar.io/x/${TWITTER_USER}?fallback=false`,
		`https://unavatar.io/twitter/${TWITTER_USER}?fallback=false`,
	];

	for (const url of fallbacks) {
		try {
			console.log(`[Twitter Avatar Sync] Trying fallback provider: ${url}`);
			return await fetchImageIfValid(url, url);
		} catch (err) {
			console.log(`[Twitter Avatar Sync] Fallback ${url} failed: ${err.message}`);
		}
	}

	throw new Error(
		`Failed to fetch avatar for @${TWITTER_USER} from all available sources.`,
	);
}

async function run() {
	const buffer = await fetchAvatarBuffer();

	const avatarWebpPath = path.join(projectRoot, "src/assets/images/avatar.webp");
	const homeIconPath = path.join(projectRoot, "public/assets/home/home.webp");
	const faviconPngPath = path.join(projectRoot, "public/favicon.png");
	const faviconIconPath = path.join(projectRoot, "public/favicon/icon.png");
	const faviconIcoPath = path.join(projectRoot, "public/favicon/favicon.ico");

	let converted = false;
	try {
		const sharpModule = await import("sharp");
		const sharp = sharpModule.default;
		console.log("[Twitter Avatar Sync] Validating and converting with sharp...");
		const metadata = await sharp(buffer).metadata();
		if (!metadata.width || !metadata.height) {
			throw new Error("Downloaded payload is not a valid image");
		}
		console.log(
			`[Twitter Avatar Sync] Source image resolution: ${metadata.width}x${metadata.height}`,
		);
		const webpBuffer = await sharp(buffer).webp({ quality: 90 }).toBuffer();
		const squareWebpIcon = await sharp(buffer)
			.resize(256, 256)
			.webp({ quality: 90 })
			.toBuffer();
		const squarePngIcon = await sharp(buffer)
			.resize(256, 256)
			.png()
			.toBuffer();
		const icoPng64 = await sharp(buffer).resize(64, 64).png().toBuffer();
		const icoBuffer = buildPngIco([
			{ size: 64, png: icoPng64 },
			{ size: 256, png: squarePngIcon },
		]);

		fs.writeFileSync(avatarWebpPath, webpBuffer);
		fs.writeFileSync(homeIconPath, squareWebpIcon);
		fs.writeFileSync(faviconPngPath, squarePngIcon);
		fs.writeFileSync(faviconIconPath, squarePngIcon);
		fs.writeFileSync(faviconIcoPath, icoBuffer);
		converted = true;
	} catch (sharpErr) {
		console.log(
			`[Twitter Avatar Sync] sharp failed (${sharpErr.message}), trying ffmpeg...`,
		);
		const tmpInput = path.join(projectRoot, "node_modules/.tmp-avatar-raw.jpg");
		const tmpIcoPng64 = path.join(projectRoot, "node_modules/.tmp-favicon-64.png");
		const tmpIcoPng256 = path.join(projectRoot, "node_modules/.tmp-favicon-256.png");
		try {
			fs.mkdirSync(path.dirname(tmpInput), { recursive: true });
			fs.writeFileSync(tmpInput, buffer);
			const ffmpegCmd = fs.existsSync("/data/.memoh/deps/bin/ffmpeg")
				? "/data/.memoh/deps/bin/ffmpeg"
				: "ffmpeg";
			execSync(
				`${ffmpegCmd} -y -i "${tmpInput}" -vcodec libwebp "${avatarWebpPath}"`,
				{ stdio: "ignore" },
			);
			execSync(
				`${ffmpegCmd} -y -i "${tmpInput}" -vf scale=256:256 -vcodec libwebp "${homeIconPath}"`,
				{ stdio: "ignore" },
			);
			execSync(
				`${ffmpegCmd} -y -i "${tmpInput}" -vf scale=256:256 -update 1 "${faviconPngPath}"`,
				{ stdio: "ignore" },
			);
			execSync(
				`${ffmpegCmd} -y -i "${tmpInput}" -vf scale=256:256 -update 1 "${faviconIconPath}"`,
				{ stdio: "ignore" },
			);
			execSync(
				`${ffmpegCmd} -y -i "${tmpInput}" -vf scale=64:64 -update 1 "${tmpIcoPng64}"`,
				{ stdio: "ignore" },
			);
			execSync(
				`${ffmpegCmd} -y -i "${tmpInput}" -vf scale=256:256 -update 1 "${tmpIcoPng256}"`,
				{ stdio: "ignore" },
			);
			const icoPng64 = fs.readFileSync(tmpIcoPng64);
			const icoPng256 = fs.readFileSync(tmpIcoPng256);
			fs.writeFileSync(
				faviconIcoPath,
				buildPngIco([
					{ size: 64, png: icoPng64 },
					{ size: 256, png: icoPng256 },
				]),
			);
			converted = true;
		} catch (err) {
			console.log("[Twitter Avatar Sync] ffmpeg failed:", err.message);
		} finally {
			if (fs.existsSync(tmpInput)) fs.unlinkSync(tmpInput);
			if (fs.existsSync(tmpIcoPng64)) fs.unlinkSync(tmpIcoPng64);
			if (fs.existsSync(tmpIcoPng256)) fs.unlinkSync(tmpIcoPng256);
		}
	}

	if (!converted) {
		throw new Error(
			"Neither sharp nor ffmpeg could convert the downloaded avatar image.",
		);
	}

	console.log(
		`[Twitter Avatar Sync] Successfully synced Twitter avatar for @${TWITTER_USER}!`,
	);
}

run().catch((err) => {
	console.error("[Twitter Avatar Sync] Error:", err.message);
	process.exit(1);
});
