#!/bin/bash -ex

DIR=$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )

SPEC=${1:?usage: run.sh <spec>}

NAME=fmd-server
export PLAYWRIGHT_DOMAIN=bookworm.com
export PLAYWRIGHT_APP_DOMAIN=${NAME}.${PLAYWRIGHT_DOMAIN}
export PLAYWRIGHT_USER=user
export PLAYWRIGHT_PASSWORD=Password1
export PLAYWRIGHT_PROJECT=desktop
export PLAYWRIGHT_ARTIFACT_DIR="$( cd "${DIR}/../.." && pwd )/artifact/screenshots"
mkdir -p "${PLAYWRIGHT_ARTIFACT_DIR}"

${DIR}/../../apt.sh curl ca-certificates

getent hosts ${PLAYWRIGHT_APP_DOMAIN} | sed "s/${PLAYWRIGHT_APP_DOMAIN}/auth.${PLAYWRIGHT_DOMAIN}/g" | tee -a /etc/hosts
cat /etc/hosts

${DIR}/wait-app.sh ${PLAYWRIGHT_APP_DOMAIN}

cd ${DIR}
${DIR}/npm-ci.sh
npx tsc --noEmit -p tsconfig.json
npx playwright test --project="${PLAYWRIGHT_PROJECT}" "${SPEC}"
