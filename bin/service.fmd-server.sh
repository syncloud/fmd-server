#!/bin/bash -e

${SNAP}/bin/wait-for-configure.sh

/bin/rm -f ${SNAP_DATA}/fmd.sock

exec ${SNAP}/fmd/fmd-server serve --config ${SNAP_DATA}/config/fmd-server.yml
