#!/usr/bin/env bash

# nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"  # This loads nvm
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"  # This loads nvm bash_completion

# Actual build.
nvm use v21.2.0
npm install
npm run build 
npm uninstall -g solid

# Get the current terminal user
current_user=$(whoami)

# Define the filename to search for
filename="solid"

# Construct the path to the user's home directory
user_directory="/Users/$current_user/.nvm"

# Find and delete the specified files under the user's home directory
echo Deleting old executables...
find "$user_directory" -name "$filename" -type l -print -delete

npm install -g .
