#!/bin/bash
# go.sh script name [exposure] : run a scene, print only what matters, make a preview
timeout ${T:-170} /tmp/bl/bin/python $1 2>&1 | grep -vE "CUEW|render  |^$|cycles  " | tail -14; /tmp/bl/bin/python view.py out/$2.exr out/$2.png ${3:-1}
