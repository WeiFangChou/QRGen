# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

QRCoder is a Safari Web Extension for iOS and macOS that generates QR codes for the current tab's URL. The project uses Xcode with a multi-target structure supporting both platforms.

## Architecture

### Project Structure
- **Shared (App)**: Contains the main app UI with WebKit view for extension management
  - `ViewController.swift`: Main controller handling WebView and Safari extension state
  - `Resources/`: HTML, CSS, JS for the app's WebView interface
- **Shared (Extension)**: Safari Web Extension code shared between platforms
  - `SafariWebExtensionHandler.swift`: Native message handling between extension and app
  - `Resources/`: Extension assets including manifest, popup, content scripts
- **iOS (App)** / **macOS (App)**: Platform-specific app targets
- **iOS (Extension)** / **macOS (Extension)**: Platform-specific extension targets

### Key Components
- `popup.js`: Extension popup that generates QR codes using current tab URL
- `manifest.json`: Web extension configuration with permissions and scripts
- `qrcode.min.js`: QR code generation library
- Platform-specific entitlements and Info.plist files

## Development Commands

### Building
```bash
# Open project in Xcode
open QRCoder.xcodeproj

# Build from command line (requires xcodebuild)
xcodebuild -project QRCoder.xcodeproj -scheme "QRCoder (iOS)" -configuration Debug
xcodebuild -project QRCoder.xcodeproj -scheme "QRCoder (macOS)" -configuration Debug
```

### Testing Safari Extension
- iOS: Test in iOS Simulator with Safari
- macOS: Enable extension in Safari → Preferences → Extensions

## Code Conventions

- Swift code follows standard Apple conventions
- Extension uses Manifest V3 format
- Cross-platform compatibility handled via preprocessor directives (`#if os(iOS)` / `#elseif os(macOS)`)
- Bundle identifier: `com.weifang.QRCoder.Extension`

## Extension Functionality

The extension:
1. Reads current tab URL via `chrome.tabs.query`
2. Generates QR code using QRCode library in popup
3. Communicates with native app via `SafariWebExtensionHandler`
4. Supports both HTTP and HTTPS URLs with appropriate permissions