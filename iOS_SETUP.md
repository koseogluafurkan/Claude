# Hello World iOS App

A simple iOS app that displays "Hello, World!" on the screen.

## Setup Instructions

### Option 1: Using Xcode (Recommended)

1. Open Xcode
2. Create a new iOS App project:
   - File → New → Project
   - Select "iOS" and "App"
   - Product Name: `HelloWorld`
   - Team: (your team)
   - Organization: (your organization)
   - Interface: SwiftUI
   - Language: Swift
   - Storage: None

3. Replace the generated files:
   - Delete the default `HelloWorldApp.swift` and `ContentView.swift`
   - Copy the `HelloWorldApp.swift` and `ContentView.swift` from this folder into your Xcode project
   - Make sure they appear in the "Copy items if needed" dialog

4. Build and Run:
   - Select an iPhone simulator
   - Press Cmd+R or click the Run button

### Option 2: Command Line (using Swift)

If you have Swift installed, you can build from command line:

```bash
swift build
swift run HelloWorld
```

## Project Structure

- **HelloWorldApp.swift**: The main app entry point with @main attribute
- **ContentView.swift**: The SwiftUI view that displays "Hello, World!"

## What the App Does

The app displays a large, bold "Hello, World!" text centered on the iPhone screen with a system background color that adapts to light/dark mode.

## Requirements

- iOS 15.0 or later
- Xcode 14.0 or later
- Swift 5.7 or later
