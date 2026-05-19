#!/usr/bin/env bash
set -e

echo "🚀 Starting clean snapshot deployment for solid-ui..."

# 1. Clean up any previous temporary Git metadata
rm -rf .git

# 2. Initialize a clean temporary local repository
git init

# 3. Add the Hugging Face Space remote
git remote add hf-ui https://huggingface.co/spaces/sundar-19/sundar-ui

# 4. Stage and commit all frontend files (excludes tgz because of .gitignore)
git add .
git commit -m "deploy: clean frontend snapshot"

# 5. Force push directly to the Hugging Face main branch
echo "📤 Uploading files to Hugging Face..."
git push -f hf-ui HEAD:refs/heads/main

# 6. Clean up temporary local Git metadata
rm -rf .git

echo "✅ solid-ui successfully pushed to Hugging Face Space!"
echo "👉 Track your build at: https://huggingface.co/spaces/sundar-19/sundar-ui"
