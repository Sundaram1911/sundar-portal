#!/usr/bin/env bash
npm install
npm run build 
npm uninstall -g solid
npm install -g .
