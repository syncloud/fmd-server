#!/bin/bash -e

for i in $(seq 1 5); do
  if npm ci --no-audit --no-fund; then
    exit 0
  fi
  echo "retry npm ci"
  sleep 10
done

echo "npm ci failed"
exit 1
