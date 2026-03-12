@echo off
color 0A
echo ===================================================
echo   TERRENCE BUILDS: INITIATING DEPLOYMENT PIPELINE
echo ===================================================
echo.

:: Ask for a custom commit message, default to "Auto-deploy update" if left blank
set /p msg="Enter a deployment note (or press Enter for default): "
if "%msg%"=="" set msg=Auto-deploy update

echo.
echo [1/3] Staging modified files...
git add .

echo.
echo [2/3] Committing changes to local registry...
git commit -m "%msg%"

echo.
echo [3/3] Pushing to GitHub and triggering Vercel...
git push origin main

echo.
echo ===================================================
echo   DEPLOYMENT TRANSMITTED. VERCEL IS NOW BUILDING.
echo ===================================================
echo.
pause