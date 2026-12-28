// swift-tools-version: 6.0
import PackageDescription

// For apps that use Swift packages, the default of new apps since React Native 0.89. Everyone else
// gets the podspec. React Native puts both of its packages at these paths, seen from the app.
let package = Package(
  name: "EverykitUI",
  platforms: [.iOS(.v15)],
  products: [
    .library(name: "EverykitUI", targets: ["EverykitUI", "EverykitUILoader"])
  ],
  dependencies: [
    .package(name: "ReactNative", path: "../../../../xcframeworks"),
    .package(name: "React-GeneratedCode", path: "../../../ios"),
  ],
  // A target holds either Swift or Objective-C, so the pod's single one is three here.
  targets: [
    .target(
      name: "EverykitUIViews",
      dependencies: [
        .product(name: "ReactHeaders", package: "ReactNative"),
        .product(name: "ReactNativeHeaders", package: "ReactNative"),
        .product(name: "ReactNativeDependenciesHeaders", package: "ReactNative"),
        .product(name: "ReactAppHeaders", package: "React-GeneratedCode"),
      ],
      path: "ios/Gestures",
      exclude: ["BackSwipeBlocker.swift"],
      publicHeadersPath: "."
    ),
    .target(
      name: "EverykitUI",
      dependencies: ["EverykitUIViews"],
      path: "ios",
      sources: ["Phone.swift", "Gestures/BackSwipeBlocker.swift"]
    ),
    .target(
      name: "EverykitUILoader",
      dependencies: ["EverykitUI"],
      path: "ios",
      sources: ["EverykitUI.m"],
      publicHeadersPath: "."
    ),
  ],
  cxxLanguageStandard: .cxx20
)
