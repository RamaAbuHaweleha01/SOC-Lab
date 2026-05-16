#!/bin/bash

rm -f /pcap/logs/.lock

zeek -C -i enp0s3 &

zeek -C -i br-1109042c3ef0
