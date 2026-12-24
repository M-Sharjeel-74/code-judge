#!/bin/sh
# Scans our three production images. They are passed as files, so the scanner
# never needs the Docker socket. Scanner version is pinned by digest (0.77.0).
set -eu
TRIVY=aquasec/trivy:0.77.0@sha256:6c905f47039ccead7e05e9c452b9a880e02d5a410d7eb6b70fa71fd9f7f54a36
for name in api worker runner; do
  echo "== $name"
  docker save "code-judge-$name" | docker run --rm -i -v trivy-cache:/root/.cache --entrypoint sh "$TRIVY" -c \
    'cat > /tmp/image.tar && trivy image --quiet --input /tmp/image.tar --scanners vuln --severity HIGH,CRITICAL --ignore-unfixed --exit-code 1'
done
