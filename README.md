<div align="center">
    <img src="./static/assets/img/icons/icon.png" width="150"></td>
    <h1>www.aimmxi.xyz</h1>
</div>
<br>

## About
This is the repository for my website (www.aimmxi.xyz), a place to organize and display all my projects and creative works. It also serves as my own space on the internet.

The aim of this project is to offer a platform that helps me preserve the things I deem important completely free of restrictions, and perhaps even make the modern web slightly less boring.

This project uses the Hugo static website generator to simplify management and is written in pure HTML and CSS, with a few lines of JavaScript to enhance appearance and add reactiveness. The code and content present in this repository are released under the GPLv3 and CC BY-SA licenses respectively.

*Thanks for the visit !*

## Building
### Prerequisites
This project requires `Hugo >= 0.146`, and optionally `minify` for production builds. On Debian based systems these can be installed with:
```
apt install hugo minify
```

If your distribution does not ship Hugo >= 0.146 (e.g. Debian 13), you can download the latest binaries from https://github.com/gohugoio/hugo/releases/

### Generation
1. Clone the repository:
```
git clone https://github.com/aimmxi/www.aimmxi.xyz.git
```

2. Production-ready builds can be generated with: 
```
make build
```

While the content served on the website is minified, original files and development builds are kept in a more readable format. If you are interested in poking at the code, run:
```
make test
```