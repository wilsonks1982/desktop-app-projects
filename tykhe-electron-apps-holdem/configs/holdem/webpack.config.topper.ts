import path from "path";
import CopyPlugin from "copy-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import { CleanWebpackPlugin } from "clean-webpack-plugin";


var commonConfig = {
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        use: "babel-loader",
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: [
          {
              loader: MiniCssExtractPlugin.loader, 
              options: {
                  publicPath: ''
              }
          },
          {
              loader: "css-loader"
          }
        ],
        exclude: /\.module\.css$/,
      },
      {
        test: /\.css$/,
        use: [
          MiniCssExtractPlugin.loader,
          {
            loader: "css-loader",
            options: {
              importLoaders: 1,
              modules: true,
            },
          },
        ],
        include: /\.module\.css$/,
      },
      {
        test: /\.(png|jpg|ico|jpeg)$/,
        type: "asset/resource",
        // loader: "file-loader",
        // options: {
        //   publicPath: "",
        //   name: "assets/images/[name].[ext]",
        // },
      },
      {
        test: /\.(mp3|wav)$/,
        loader: "file-loader",
        options: {
          publicPath: "",
          name: "assets/sounds/[name].[ext]",
        },
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/,
        loader: "file-loader",
        options: {
          publicPath: "",
          name: "fonts/[name].[ext]",
        },
      },
      {
        test: /\.svg$/,
        loader: 'svg-inline-loader'
      },
    ],
  },
  resolve: {
    extensions: [".js", ".jsx"],
  },
};


var topperConfig = Object.assign({}, commonConfig, {
  target: "web",
  name: "topper",
  entry: "./src/renderer/holdem/topper/topper/index.js",
  output: {
    filename: "topper-bundle.js",
    path: path.resolve(__dirname, "../../release/app/dist/renderer/holdem/topper"),
  },
  plugins: [
    new CopyPlugin({
      patterns: [{ from: "./src/renderer/holdem/topper/topper/index.html" }],
    }),
    new MiniCssExtractPlugin({
      filename: "[name].css",
    }),
    new CleanWebpackPlugin(),
  ],
});


module.exports = () => {
  return [
    topperConfig,
  ];
};
