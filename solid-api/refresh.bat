@echo off
echo Installing dependencies...
call npm i

echo Building the project...
call npm run build

echo Removing Solid binary...
del "C:\Users\Lenovo\AppData\Roaming\npm\solid" 2>nul

echo Installing global dependencies...
call npm i -g

echo Refresh complete!
pause
