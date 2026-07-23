#!/usr/bin/env bash
set -e

echo "🚀 Starting clean snapshot deployment for solid-api..."

# 1. Clean up any previous temporary Git metadata
rm -rf .git

# 2. Initialize a clean temporary local repository
git init
git lfs install --local

# 3. Add the Hugging Face Space remote
git remote add hf https://huggingface.co/spaces/sundar-19/sundar-app

# 4. Stage and commit all backend files
git add .
git commit -m "deploy: clean backend snapshot"

# 5. Force push directly to the Hugging Face main branch
echo "📤 Uploading files to Hugging Face..."
git push -f hf HEAD:refs/heads/main

# 6. Clean up temporary local Git metadata
rm -rf .git

echo "✅ solid-api successfully pushed to Hugging Face Space!"
echo "👉 Track your build at: https://huggingface.co/spaces/sundar-19/sundar-app"
