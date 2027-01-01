W="villa armR armL way.s way.r way.l end gate"; G="room.voice room.checks room.telemetry room.dressing room.pitch room.office room.planets room.showcase"
L=""; for g in $G; do L="$L $g $g-R $g-L"; done
echo $W $L | tr ' ' '\n' | xargs -P 3 -n 5 python -I denoise.py > clean.log 2>&1; echo cleaned >> clean.log
