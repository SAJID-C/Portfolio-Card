"""Package the built site and deploy it to the cPanel host.

Run `npm run build` first. In GitHub Actions it signs in with the CPANEL_API_TOKEN secret.
On your own computer, without that variable, it asks for the cPanel password and never stores it.
"""
import getpass, http.cookiejar, io, json, os, re, secrets, sys, tarfile, time, urllib.error, urllib.parse, urllib.request, uuid

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
CPANEL = os.environ.get("DEPLOY_CPANEL", "https://ultra.webfastdns.com:2083")
SITE = os.environ.get("DEPLOY_SITE", "https://mdsajidchowdhury.com")
USER, HOME = "mdsajidc", "/home/mdsajidc"
TOKEN = os.environ.get("CPANEL_API_TOKEN", "").strip()
opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))

def call(url, data=None, headers=None, timeout=300):
    headers = dict(headers or {})
    if TOKEN and url.startswith(CPANEL):  # the token is only ever sent to cPanel
        headers["Authorization"] = f"cpanel {USER}:{TOKEN}"
    req = urllib.request.Request(url, data=data, headers=headers)
    with opener.open(req, timeout=timeout) as r:
        return r.read().decode("utf-8", "replace")

def package():
    """Return (bundle bytes, build id) made from the output of `npm run build`."""
    standalone = os.path.join(ROOT, ".next", "standalone")
    if not os.path.isfile(os.path.join(standalone, "server.js")):
        sys.exit("No build found. Run `npm run build` first.")
    with open(os.path.join(ROOT, ".next", "BUILD_ID"), encoding="utf-8") as f:
        build_id = f.read().strip()
    if not re.fullmatch(r"[A-Za-z0-9_-]+", build_id):
        sys.exit("Unexpected build id.")
    # An explicit list, so local files (secrets, notes, videos) can never end up in the bundle.
    parts = [(os.path.join(standalone, n), n) for n in (".next", "node_modules", "package.json", "server.js")]
    parts += [(os.path.join(ROOT, ".next", "static"), ".next/static"),
              (os.path.join(ROOT, "public"), "public"),
              (os.path.join(ROOT, "node_modules", "nodemailer"), "node_modules/nodemailer")]
    skip = lambda i: None if os.path.basename(i.name).startswith(".env") else i
    out = io.BytesIO()
    with tarfile.open(fileobj=out, mode="w:gz") as tar:
        for path, name in parts:
            tar.add(path, arcname=name, filter=skip)
    return out.getvalue(), build_id

def login():
    if TOKEN:
        return CPANEL
    pw = os.environ.get("DEPLOY_TEST_PW") or getpass.getpass("cPanel password (hidden while typing): ")
    body = urllib.parse.urlencode({"user": USER, "pass": pw}).encode()
    try:
        res = json.loads(call(CPANEL + "/login/?login_only=1", body))
    except (urllib.error.HTTPError, ValueError):
        sys.exit("Login failed. Check the password. Nothing was changed.")
    if not res.get("security_token"):
        sys.exit("Login failed. Nothing was changed.")
    return CPANEL + res["security_token"]

def upload(base, folder, name, content):
    b = uuid.uuid4().hex
    part = lambda h, v: f"--{b}\r\nContent-Disposition: form-data; {h}\r\n\r\n".encode() + v + b"\r\n"
    body = (part('name="dir"', folder.encode()) + part('name="overwrite"', b"1")
            + part(f'name="file-1"; filename="{name}"', content) + f"--{b}--\r\n".encode())
    res = json.loads(call(base + "/execute/Fileman/upload_files", body,
                          {"Content-Type": f"multipart/form-data; boundary={b}"}))
    if not res.get("status") or (res.get("data") or {}).get("failed"):
        raise RuntimeError(f"upload of {name} failed: {res.get('errors') or res.get('data')}")

def remove(base, paths):
    for p in paths:
        q = urllib.parse.urlencode({"cpanel_jsonapi_user": USER, "cpanel_jsonapi_apiversion": 2,
            "cpanel_jsonapi_module": "Fileman", "cpanel_jsonapi_func": "fileop",
            "op": "unlink", "sourcefiles": p})
        try:
            call(base + "/json-api/cpanel?" + q, timeout=60)
        except Exception as e:
            print(f"  could not confirm removal of {p}: {e}")

def main():
    ts = time.strftime("%Y%m%d%H%M%S")
    token = secrets.token_hex(24)
    tar, sh, php = f"deploy_{ts}.tar.gz", f"deploy_{ts}.sh", f"deploy_{secrets.token_hex(12)}.php"
    bundle, build_id = package()
    remote = open(os.path.join(HERE, "remote.sh"), "rb").read().replace(b"\r\n", b"\n")
    helper = f"""<?php
if (!hash_equals('{token}', (string)($_POST['t'] ?? ''))) {{ http_response_code(404); exit; }}
unlink(__FILE__);
ignore_user_abort(true); set_time_limit(180);
echo shell_exec('bash {HOME}/{sh} {HOME} {HOME}/{tar} {ts} http://127.0.0.1:3001/ {build_id} 2>&1');
""".encode()
    base = login()
    print("Using the API token." if TOKEN else "Logged in.")
    out = ""
    try:
        print(f"Uploading bundle ({len(bundle) / 1e6:.1f} MB)...")
        upload(base, HOME, tar, bundle)
        upload(base, HOME, sh, remote)
        upload(base, HOME + "/public_html", php, helper)
        print("Backing up, switching version and restarting...")
        out = call(f"{SITE}/{php}", urllib.parse.urlencode({"t": token}).encode(), {"User-Agent": "Mozilla/5.0"})
        print(out.strip())
    except Exception as e:
        print(f"ERROR: {e}")
    finally:
        print("Removing temporary files...")
        remove(base, [f"{HOME}/{tar}", f"{HOME}/{sh}", f"{HOME}/public_html/{php}"])
    if "DEPLOY_OK" not in out:
        sys.exit("NOT DEPLOYED. Send this output to Claude.")
    if build_id not in call(f"{SITE}/?v={ts}", headers={"User-Agent": "Mozilla/5.0"}, timeout=60):
        sys.exit("Deployed, but the public page does not show the new version.")
    print("LIVE CHECK OK: the new version is on the site.")

if __name__ == "__main__":
    main()
