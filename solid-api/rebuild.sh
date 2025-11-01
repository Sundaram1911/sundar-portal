#!/usr/bin/env bash
npm i
npm run build 
rm /opt/homebrew/bin/solid
rm ~/.nvm/versions/node/v24.6.0/bin/solid
npm i -g