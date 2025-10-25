# Hello World iOS App

A simple iOS application that displays "Hello World" on the screen.

## Features

- Displays "Hello World" text in large, bold blue font
- Built with SwiftUI
- Supports iOS 16.0 and later
- Works on both iPhone and iPad

## Project Structure

```
HelloWorldApp/
├── HelloWorldAppApp.swift  # Main app entry point
├── ContentView.swift        # Main view with "Hello World" text
├── Info.plist              # App configuration
└── HelloWorldApp.xcodeproj/ # Xcode project file
```

## How to Run

1. Open `HelloWorldApp.xcodeproj` in Xcode
2. Select your target device or simulator
3. Press `Cmd + R` or click the Run button
4. The app will launch and display "Hello World"

## Requirements

- Xcode 14.0 or later
- iOS 16.0 or later
- macOS for development

## Code Overview

The app uses SwiftUI to create a simple interface:

```swift
struct ContentView: View {
    var body: some View {
        VStack {
            Text("Hello World")
                .font(.largeTitle)
                .fontWeight(.bold)
                .foregroundColor(.blue)
                .padding()
        }
    }
}
```

## License

This is a simple demo app created for learning purposes.
