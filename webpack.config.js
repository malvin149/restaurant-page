import path from "node:path"
import HtmlWebpackPlugin from "html-webpack-plugin"

export default {
	mode: "development",
	entry: "./src/index.js",
	devtool: "eval-source-map",
	output: {
		filename: "main.js",
		path: path.resolve(import.meta.dirname, "dist"),
		clean: true,
	},
	devServer: {
		open: true,
		watchFiles: ["./src/index.html"],
	},
	module: {
		rules: [
			{
				test: /\.css$/i,
			},
			{
				test: /\.(png|jpe?g|gif|svg)$/i,
				type: "asset/resource",
			},
		],
	},
	plugins: [
		new HtmlWebpackPlugin({
			template: "./src/index.html",
		}),
	],
}
