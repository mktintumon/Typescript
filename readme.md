# Installation
- npm install -g typescript
- tsc -v 


# Configuration
- tsc --init ( generates tsconfig.json file )
- Make changes in the generated file  
    "rootDir": "./src",
    "outDir": "./dist",
    "removeComments": true,
    "noEmitOnError": true,
- now use "tsc" for compilation


# Debugging
- Go to debug icon
- Click on "create a launch.json file"
- Add ( "preLaunchTask": "tsc: build - tsconfig.json" ) to launch.json
- Now put break points in ts file and go to debug icon and click on launch
