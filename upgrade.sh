# Upgrade solid api dependencies
npm upgrade --prefix solid-api @solidstarters/solid-core
npm upgrade --prefix solid-api @solidstarters/solid-code-builder
# Upgrade solid ui dependencies
npm upgrade --prefix solid-ui @solidstarters/solid-core-ui
## copy the theme files from node modules to the public/themes folder within solid-ui
npm run --prefix solid-ui postinstall
# cd into solid-api directory and run the rebuild.sh  &  solid seed command
cd solid-api && ./rebuild.sh && solid seed && cd ..