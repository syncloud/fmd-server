APP = 'fmd-server'
SERVICES = ['fmd-server', 'nginx']


def settle(device):
    device.run_ssh('snap wait system seed.loaded', retries=100, throw=False)
    device.run_ssh('snap set system refresh.hold=2099-01-01T00:00:00Z', retries=20, throw=False)
    device.run_ssh('snap abort --last=auto-refresh', throw=False)
    device.run_ssh('snap watch --last=auto-refresh', throw=False)


def assert_no_restarts(device):
    for service in SERVICES:
        output = device.run_ssh('systemctl show -p NRestarts --value snap.{0}.{1}.service'.format(APP, service))
        restarts = output.strip().splitlines()[-1].strip()
        assert restarts == '0', '{0}.{1} was restarted {2} times'.format(APP, service, restarts)
