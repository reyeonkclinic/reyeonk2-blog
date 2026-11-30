import fs from "node:fs";
import path from "node:path";
import { DateTime } from "luxon";

export default function(eleventyConfig) {
	eleventyConfig.addFilter("readableDate", (dateObj, format, zone) => {
		// Formatting tokens for Luxon: https://moment.github.io/luxon/#/formatting?id=table-of-tokens
		return DateTime.fromJSDate(dateObj, { zone: zone || "utc" }).toFormat(format || "dd LLLL yyyy");
	});

	eleventyConfig.addFilter("htmlDateString", (dateObj) => {
		// dateObj input: https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#valid-date-string
		return DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat('yyyy-LL-dd');
	});

	// Get the first `n` elements of a collection.
	eleventyConfig.addFilter("head", (array, n) => {
		if(!Array.isArray(array) || array.length === 0) {
			return [];
		}
		if( n < 0 ) {
			return array.slice(n);
		}

		return array.slice(0, n);
	});

	// Return the smallest number argument
	eleventyConfig.addFilter("min", (...numbers) => {
		return Math.min.apply(null, numbers);
	});

	// Return the keys used in an object
	eleventyConfig.addFilter("getKeys", target => {
		return Object.keys(target);
	});

	eleventyConfig.addFilter("filterTagList", function filterTagList(tags) {
		return (tags || []).filter(tag => ["all", "posts"].indexOf(tag) === -1);
	});

	eleventyConfig.addFilter("sortAlphabetically", strings =>
		(strings || []).sort((b, a) => b.localeCompare(a))
	);
	// URL of the translated counterpart of a page for a language code.
	// `alternates` is the page's list of { lang, url }; falls back to `fallback`.
	eleventyConfig.addFilter("langUrl", (alternates, code, fallback) => {
		const hit = Array.isArray(alternates) ? alternates.find((a) => a.lang === code) : null;
		return hit ? hit.url : fallback;
	});
	// ---- SEO helpers: internal links between posts, automatic hreflang ----

	// A post can belong to several topics (decided from its URL slug).
	const TOPIC_RULES = [
		["ulthera", /ulthera|ulthermage|thermage-flx|eyesera|eyethera|eye-complex/],
		["density", /density/],
		["onda", /onda|virtue-rf|bulldog|retuo/],
		["pore", /potenza|pore/],
		["skin", /skinbooster|gouri|acne/],
		["filler", /filler|aesthefill/],
	];
	const slugOf = (url) => String(url || "").replace(/\/+$/, "").split("/").pop();
	const topicsOf = (url) => {
		const slug = slugOf(url);
		return TOPIC_RULES.filter(([, re]) => re.test(slug)).map(([key]) => key);
	};

	// Find a Korean post in a collection by its slug.
	eleventyConfig.addFilter("postBySlug", (posts, slug) => {
		const url = `/blog/${slug}/`;
		return (posts || []).find((post) => post.url === url);
	});

	// Related posts for the page at `url`, in the same language collection.
	// Returns [] when `url` is not a post, so it is safe to call from any layout.
	eleventyConfig.addFilter("relatedForPage", (collections, url, count = 5) => {
		const m = /^\/(?:(en|ja|zh)\/)?blog\/([^/]+)\/$/.exec(url || "");
		if (!m || !collections) return [];
		const list = collections[m[1] ? `posts_${m[1]}` : "posts"] || [];
		const current = list.find((post) => post.url === url);
		if (!current) return [];
		const mine = topicsOf(url);
		return list
			.filter((post) => post.url !== url)
			.map((post) => ({
				post,
				score: topicsOf(post.url).filter((t) => mine.includes(t)).length,
				gap: Math.abs(post.date - current.date),
			}))
			.sort((a, b) => b.score - a.score || a.gap - b.gap)
			.slice(0, count)
			.map((item) => item.post);
	});

	// Translated column pages (/en|ja|zh/blog/<slug>/); older ones were written without an <h1>.
	eleventyConfig.addFilter("isTranslatedPost", (url) => /^\/(?:en|ja|zh)\/blog\/[^/]+\/$/.test(url || ""));

	// hreflang list for blog posts that do not declare `alternates` themselves:
	// every language version that exists on disk, plus x-default.
	const siteRoot = path.resolve("content");
	const LANG_DIRS = [
		["ko", "blog", "/blog"],
		["en", "en/blog", "/en/blog"],
		["ja", "ja/blog", "/ja/blog"],
		["zh-Hans", "zh/blog", "/zh/blog"],
	];
	eleventyConfig.addFilter("autoAlternates", (url) => {
		const m = /^\/(?:(?:en|ja|zh)\/)?blog\/([^/]+)\/$/.exec(url || "");
		if (!m) return [];
		const slug = m[1];
		const found = LANG_DIRS
			.filter(([, dir]) => fs.existsSync(path.join(siteRoot, dir, slug, `${slug}.html`)))
			.map(([code, , prefix]) => ({ lang: code, url: `${prefix}/${slug}/` }));
		if (found.length < 2) return [];
		const base = found.find((a) => a.lang === "ko") || found[0];
		return [...found, { lang: "x-default", url: base.url }];
	});
};
