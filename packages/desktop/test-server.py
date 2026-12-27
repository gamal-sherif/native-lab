"""Smoke-check the bundled-content server including its origin and path restrictions."""
import http.client
import subprocess
import sys

p = subprocess.Popen([sys.argv[1], sys.argv[2]], stdout=subprocess.PIPE)
try:
    assert p.stdout.readline().strip() == b"ready"
    for target, status, host in [
        ("/index.html", 200, None), ("/../package.json", 404, None),
        ("/%2e%2e/package.json", 404, None), ("/nonexistent", 404, None),
        ("/index.html", 400, "invalid.example"),
    ]:
        conn = http.client.HTTPConnection("127.0.0.1", 41873, timeout=4)
        conn.request("GET", target, headers={"Host": host} if host else {})
        response = conn.getresponse()
        assert response.status == status, (target, response.status)
        if status == 200:
            assert b"Native Lab" in response.read()
            assert response.getheader("Cross-Origin-Resource-Policy") == "same-origin"
        conn.close()
    print("Bundled-content server checks passed")
finally:
    p.terminate()
    p.wait(timeout=5)
