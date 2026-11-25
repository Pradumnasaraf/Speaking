# Demo: same app on node:22 vs a Docker Hardened Image

A small Express app that uses axios, built on two bases:

- `Dockerfile.regular`: `node:22`
- `Dockerfile.dhi`: builds on `dhi.io/node:22-dev`, runs on `dhi.io/node:22`

All the commands and steps to run the demo are in [COMMANDS.md](COMMANDS.md).
