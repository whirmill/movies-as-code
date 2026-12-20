#!/bin/sh
trap 'echo "I will be back"; exec "$0"' TERM INT
while :; do
	sleep 1
done
