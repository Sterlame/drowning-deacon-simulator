# Puts a version number on every script and the stylesheet, so that a browser never mixes an old file with a new one.
# Run it on the copy that's about to be published:  python3 tools/stamp.py 2026-12-31
import re, sys, glob, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); v = re.sub(r'[^0-9a-zA-Z]', '', sys.argv[1])
for f in glob.glob(root + '/js/*.js'):
    s = open(f, encoding='utf8').read(); t = re.sub(r"(from '\./[\w.-]+\.js)(?:\?v=\w+)?'", r"\1?v=%s'" % v, s)
    if t != s: open(f, 'w', encoding='utf8').write(t)
p = root + '/index.html'; s = open(p, encoding='utf8').read(); open(p, 'w', encoding='utf8').write(re.sub(r'((?:css/style\.css|js/main\.js))(?:\?v=\w+)?"', r'\1?v=%s"' % v, s))
