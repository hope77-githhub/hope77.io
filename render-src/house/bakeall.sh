# usage: bakeall.sh <how fine: 1 is a quick first look>
cd "$(dirname "$0")"
F=${1:-1}; A=$((12*F)); B=$((20*F))
W="armR armL way.s way.r way.l end gate"
G="room.voice room.checks room.telemetry room.dressing room.pitch room.office room.planets"
b() { nice -n 15 python -I bake.py "$@" 2>&1 | grep --line-buffered -E "secs|rror|ready"; }
b $A sky,lamps,sunB,sunA,sunC 7 0 1 villa $W
b $A sky,lamps 7 0 1 $G
b $B sunB,sunA,sunC 7 0 .5 $G
b $A sky,lamps 8 0 1 room.showcase
b $B sunB,sunA,sunC 8 0 .5 room.showcase
b $B sunB,sunA,sunC 8 1 .5 room.showcase
b $B sunB,sunA,sunC 7 1 .5 $G
echo all done
