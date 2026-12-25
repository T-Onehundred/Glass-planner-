#!/bin/bash
# photographs the planner in Safari's engine. webkit.sh W H OUT_%d.png ISO "js||js" WAITMS STATE.json|sample|none
# needs webkit2gtk-4.1 with python gi, xvfb and imagemagick
export TZ=Australia/Perth GDK_SCALE=2 LIBGL_ALWAYS_SOFTWARE=1 WEBKIT_DISABLE_SANDBOX_THIS_IS_DANGEROUS=1
cd "$(dirname "$0")" && xvfb-run -a -s "-screen 0 $(( $1*2 ))x$(( $2*2 ))x24 +extension GLX" /usr/bin/python3.12 webkit.py "$@" 2>&1 | grep -v -i -E "dbus|a11y|warning|mesa|libEGL" | tail -8
