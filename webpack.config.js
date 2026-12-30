const fs = require("node:fs");
const path = require("node:path");

module.exports = {
  entry: "./src/index.js",
  output: {
    filename: "assets/main.js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
  plugins: [
    {
      apply(compiler) {
        compiler.hooks.thisCompilation.tap("CopyHtmlPlugin", (compilation) => {
          compilation.hooks.processAssets.tap(
            {
              name: "CopyHtmlPlugin",
              stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL,
            },
            () => {
              const html = fs.readFileSync(path.resolve(__dirname, "public/index.html"), "utf8");
              compilation.emitAsset(
                "index.html",
                new compiler.webpack.sources.RawSource(html),
              );
            },
          );
        });
      },
    },
  ],
};
