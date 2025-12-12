# Installation
- npm install -g typescript
- tsc -v 


# Debugging
- Go to debug icon
- Click on "create a launch.json file"
- Add ( "preLaunchTask": "tsc: build - tsconfig.json" ) to launch.json
- Now put break points in ts file and go to debug icon and click on launch


# Configuration
- tsc --init ( generates tsconfig.json file )
- Make changes in the generated file  (according to need)
    "rootDir": "./src",
    "outDir": "./dist",
    "removeComments": true,
    "noEmitOnError": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noUnusedLocals": true,
- now use "tsc" for compilation
- then run your generated js file


