# Commands

Run everything from the `demo/` folder.

You need:

- Docker Desktop running and signed in with your Docker account. Docker Hardened Images are free, but `dhi.io` pulls fail with "unauthorized" if you are not signed in
- Docker Scout (included with Docker Desktop)
- macOS or Linux terminal. Steps 5 and 8 use `sed` and `grep`, so on Windows run the commands in WSL

Your CVE numbers may differ from the talk, because new CVEs are found and images are rebuilt all the time.

## 1. Pull the base images

```
docker pull node:22
docker pull dhi.io/node:22
docker pull dhi.io/node:22-dev
```

## 2. Build both images

Same app, same Node.js 22. Only the base image is different.

```
docker build -f Dockerfile.regular -t wad-demo:regular .
docker build -f Dockerfile.dhi -t wad-demo:dhi .
```

## 3. Start both containers

```
docker run -d --rm --name regular wad-demo:regular
docker run -d --rm --name dhi wad-demo:dhi
```

## 4. Scan both images

Shows the CVE count by severity for each image.

```
docker scout quickview local://wad-demo:regular
docker scout quickview local://wad-demo:dhi
```

## 5. Compare the two images

The full comparison is long. The second command keeps only the overview and policies.

```
docker scout compare local://wad-demo:dhi --to local://wad-demo:regular --ignore-unchanged
docker scout compare local://wad-demo:dhi --to local://wad-demo:regular --ignore-unchanged | sed -n '/## Overview/,/## Environment/p;/## Policies/,/## Packages/p'
```

## 6. Check the shell and user

The regular image prints `root`. The DHI image has no shell, so the command fails.

```
docker exec regular sh -c 'whoami'
docker exec dhi sh -c 'whoami'
```

## 7. Verify the signature

Look for "The signatures were verified against the specified public key".

```
docker scout attest get registry://dhi.io/node:22 --predicate-type https://openvex.dev/ns/v0.2.0 --verify --skip-tlog
```

## 8. SBOM and VEX

The SBOM lists every package in the image; `grep` finds one package. The VEX shows which CVEs do not affect the image and why.

```
docker scout sbom --format list local://wad-demo:dhi
docker scout sbom --format list local://wad-demo:dhi | grep axios
docker scout vex get registry://dhi.io/node:22
```

## 9. Clean up

```
docker rm -f regular dhi
```
