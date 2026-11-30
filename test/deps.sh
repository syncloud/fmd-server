#!/bin/bash -e
DIR=$( cd "$( dirname "$0" )" && pwd )

${DIR}/../apt.sh sshpass openssh-client
pip install --retries 10 --timeout 60 -r ${DIR}/requirements.txt
