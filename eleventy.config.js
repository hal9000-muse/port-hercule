export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("src/notices/**/*.{jpg,jpeg,png,gif,webp}");
  eleventyConfig.addCollection("notices", (collectionApi) =>
    collectionApi
      .getFilteredByGlob("src/notices/*/index.html")
      .sort((a, b) => (a.data.order ?? 999) - (b.data.order ?? 999))
  );
  eleventyConfig.addFilter("dateSlash", (date) => {
    const d = new Date(date);
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, "0");
    const day = String(d.getUTCDate()).padStart(2, "0");
    return `${y}/${m}/${day}`;
  });
  return {
    dir: { input: "src", output: "_site", includes: "_includes" },
    templateFormats: ["njk", "html"],
    htmlTemplateEngine: "njk",
  };
}
