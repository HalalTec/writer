function addTailwindToPostCSS(config) {
  const rules = config.module.rules.find((rule) => Array.isArray(rule.oneOf));
  if (!rules) return;

  rules.oneOf.forEach((rule) => {
    const loaders = Array.isArray(rule.use) ? rule.use : [];
    loaders.forEach((loader) => {
      if (
        typeof loader === "object" &&
        loader.loader?.includes("postcss-loader") &&
        loader.options?.postcssOptions
      ) {
        const plugins = loader.options.postcssOptions.plugins;
        if (Array.isArray(plugins)) {
          loader.options.postcssOptions.plugins = [
            require("@tailwindcss/postcss"),
            ...plugins,
          ];
        }
      }
    });
  });
}

module.exports = function override(config) {
  addTailwindToPostCSS(config);
  return config;
};