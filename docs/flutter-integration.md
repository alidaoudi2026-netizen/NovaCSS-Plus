# NovaCSS Flutter & Dart Integration Guide

## 🎯 Overview

NovaCSS can be seamlessly integrated with Flutter/Dart applications through the web platform and Flutter Web. This guide shows you how to use NovaCSS for faster prototyping, consistent design, and easier theming in your Flutter applications.

## 📦 Installation

### Option 1: CDN (Recommended for Quick Start)

Add NovaCSS via CDN in your Flutter Web application:

```dart
// In your web/index.html or web/index.html file
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Flutter App</title>
    
    <!-- NovaCSS CDN -->
    <link rel="stylesheet" href="https://cdn.novacss.com/nova.min.css">
    <script src="https://cdn.novacss.com/nova.theme.js"></script>
    
    <!-- Your Flutter App -->
    <script src="main.dart.js" type="application/javascript"></script>
</head>
<body>
    <script>
        if ('serviceWorker' in navigator) {
            window.addEventListener('flutter-first-frame', function () {
                navigator.serviceWorker.register('flutter_service_worker.js');
            });
        }
    </script>
</body>
</html>
```

### Option 2: Local Files

Download and include NovaCSS files locally in your Flutter project:

1. Copy NovaCSS files to your `web/` directory:
```bash
flutter pub get
mkdir -p web/css
cp nova-css/build/nova.min.css web/css/
cp nova-css/build/nova.theme.js web/js/
```

2. Update your `web/index.html`:
```html
<link rel="stylesheet" href="css/nova.min.css">
<script src="js/nova.theme.js"></script>
```

## 🎨 Using NovaCSS in Flutter

### Basic Widget with NovaCSS Classes

```dart
import 'package:flutter/material.dart';
import 'dart:html' as html;

class NovaButton extends StatelessWidget {
  final String text;
  final VoidCallback? onPressed;
  
  const NovaButton({
    required this.text,
    this.onPressed,
  });

  @override
  Widget build(BuildContext context) {
    return HtmlElementView(
      viewType: 'button',
      onPlatformViewCreated: (id) {
        // Apply NovaCSS classes
        final element = html.document.getElementById('button_$id');
        element?.classes.addAll(['nv-btn', 'nv-btn-primary']);
        element?.setAttribute('onclick', 'handleClick()');
      },
      child: Text(text),
    );
  }
}
```

### Advanced: Flutter Web Integration with HTML

```dart
import 'package:flutter/material.dart';
import 'dart:html' as html;

class NovaCard extends StatelessWidget {
  final String title;
  final String description;
  final Widget? footer;
  
  const NovaCard({
    required this.title,
    required this.description,
    this.footer,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.1),
            blurRadius: 10,
            offset: Offset(0, 4),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Card Header - Using NovaCSS patterns
          Container(
            padding: EdgeInsets.all(16),
            decoration: BoxDecoration(
              gradient: LinearGradient(
                colors: [Color(0xFF3B82F6), Color(0xFF22C55E)],
              ),
              borderRadius: BorderRadius.only(
                topLeft: Radius.circular(12),
                topRight: Radius.circular(12),
              ),
            ),
            child: Text(
              title,
              style: TextStyle(
                color: Colors.white,
                fontSize: 18,
                fontWeight: FontWeight.w600,
              ),
            ),
          ),
          // Card Body
          Padding(
            padding: EdgeInsets.all(16),
            child: Text(
              description,
              style: TextStyle(
                fontSize: 14,
                color: Colors.grey[700],
              ),
            ),
          ),
          // Card Footer
          if (footer != null)
            Container(
              padding: EdgeInsets.all(16),
              decoration: BoxDecoration(
                border: Border(
                  top: BorderSide(color: Colors.grey[300]!),
                ),
              ),
              child: footer!,
            ),
        ],
      ),
    );
  }
}
```

## 🎨 Theme Management in Flutter

### Switching Themes Dynamically

```dart
import 'package:flutter/material.dart';
import 'dart:html' as html;

class ThemeManager {
  static void setTheme(String themeName) {
    // Set data-theme attribute
    html.document.documentElement?.setAttribute('data-theme', themeName);
    
    // Save to localStorage
    html.window.localStorage['nova-theme'] = themeName;
    
    // Trigger Flutter rebuild if needed
    // You can use a ChangeNotifier or State management here
  }
  
  static String getTheme() {
    return html.window.localStorage['nova-theme'] ?? 'light';
  }
  
  static void initializeTheme() {
    final savedTheme = getTheme();
    setTheme(savedTheme);
  }
}

// Usage in your app
ThemeManager.setTheme('dark'); // or 'light', 'glass', 'material', 'neon'
```

### Theme Provider (State Management)

```dart
import 'package:flutter/material.dart';
import 'dart:html' as html;

class ThemeProvider extends ChangeNotifier {
  String _theme = 'light';
  
  String get theme => _theme;
  
  void setTheme(String themeName) {
    _theme = themeName;
    html.document.documentElement?.setAttribute('data-theme', themeName);
    html.window.localStorage['nova-theme'] = themeName;
    notifyListeners();
  }
  
  void initialize() {
    _theme = html.window.localStorage['nova-theme'] ?? 'light';
    html.document.documentElement?.setAttribute('data-theme', _theme);
  }
}

// In your MaterialApp
final themeProvider = ThemeProvider();

MaterialApp(
  theme: ThemeData(
    // Flutter theme based on NovaCSS
    primaryColor: Color(0xFF3B82F6), // NovaCSS primary color
    colorScheme: ColorScheme.light(
      primary: Color(0xFF3B82F6),
      secondary: Color(0xFF22C55E),
      surface: Color(0xFFF8F9FA),
    ),
  ),
)
```

## 🎯 NovaCSS Components in Flutter

### Button Component

```dart
class NovaButton extends StatelessWidget {
  final String text;
  final VoidCallback? onPressed;
  final bool isPrimary;
  final bool isDisabled;
  final bool isBlock;
  final Size buttonSize;
  
  const NovaButton({
    required this.text,
    this.onPressed,
    this.isPrimary = true,
    this.isDisabled = false,
    this.isBlock = false,
    this.buttonSize = Size(100, 44),
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      width: isBlock ? double.infinity : buttonSize.width,
      height: buttonSize.height,
      decoration: BoxDecoration(
        gradient: isPrimary 
          ? LinearGradient(
              colors: [Color(0xFF3B82F6), Color(0xFF22C55E)],
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            )
          : null,
        color: isPrimary ? null : Colors.white,
        borderRadius: BorderRadius.circular(8),
        border: isPrimary ? null : Border.all(color: Color(0xFF3B82F6)),
        boxShadow: [
          BoxShadow(
            color: isPrimary 
              ? Color(0xFF3B82F6).withOpacity(0.3)
              : Colors.transparent,
            blurRadius: 10,
            offset: Offset(0, 4),
          ),
        ],
      ),
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: isDisabled ? null : onPressed,
          borderRadius: BorderRadius.circular(8),
          child: Center(
            child: Text(
              text,
              style: TextStyle(
                color: isPrimary ? Colors.white : Color(0xFF3B82F6),
                fontSize: 16,
                fontWeight: FontWeight.w600,
              ),
            ),
          ),
        ),
      ),
    );
  }
}
```

### Card Component

```dart
class NovaCard extends StatelessWidget {
  final String? header;
  final Widget body;
  final Widget? footer;
  final bool isGlass;
  final bool isNeumorphic;
  
  const NovaCard({
    this.header,
    required this.body,
    this.footer,
    this.isGlass = false,
    this.isNeumorphic = false,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: isGlass || isNeumorphic 
          ? Colors.white.withOpacity(0.1)
          : Colors.white,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(
          color: Colors.grey[300]!,
          width: 1,
        ),
        boxShadow: isNeumorphic
          ? [
              BoxShadow(
                color: Colors.black.withOpacity(0.2),
                blurRadius: 8,
                offset: Offset(4, 4),
              ),
              BoxShadow(
                color: Colors.white,
                blurRadius: 8,
                offset: Offset(-4, -4),
              ),
            ]
          : [
              BoxShadow(
                color: Colors.black.withOpacity(0.1),
                blurRadius: 10,
                offset: Offset(0, 4),
              ),
            ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (header != null)
            Container(
              width: double.infinity,
              padding: EdgeInsets.all(16),
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  colors: [Color(0xFF3B82F6), Color(0xFF22C55E)],
                ),
                borderRadius: BorderRadius.only(
                  topLeft: Radius.circular(12),
                  topRight: Radius.circular(12),
                ),
              ),
              child: Text(
                header!,
                style: TextStyle(
                  color: Colors.white,
                  fontSize: 18,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ),
          Padding(
            padding: EdgeInsets.all(16),
            child: body,
          ),
          if (footer != null)
            Container(
              width: double.infinity,
              padding: EdgeInsets.all(16),
              decoration: BoxDecoration(
                border: Border(
                  top: BorderSide(color: Colors.grey[300]!),
                ),
              ),
              child: footer!,
            ),
        ],
      ),
    );
  }
}
```

## 📱 Responsive Design in Flutter

```dart
class ResponsiveLayout extends StatelessWidget {
  final Widget mobile;
  final Widget? tablet;
  final Widget desktop;
  
  const ResponsiveLayout({
    required this.mobile,
    this.tablet,
    required this.desktop,
  });

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, constraints) {
        if (constraints.maxWidth < 640) {
          // Mobile (NovaCSS: sm breakpoint)
          return mobile;
        } else if (constraints.maxWidth < 1024) {
          // Tablet (NovaCSS: md/lg breakpoint)
          return tablet ?? mobile;
        } else {
          // Desktop (NovaCSS: lg/xl breakpoint)
          return desktop;
        }
      },
    );
  }
}

// Usage
ResponsiveLayout(
  mobile: Container(child: Text('Mobile Layout')),
  tablet: Container(child: Text('Tablet Layout')),
  desktop: Container(child: Text('Desktop Layout')),
)
```

## 🎨 Animation Integration

```dart
class AnimatedCard extends StatefulWidget {
  final Widget child;
  
  const AnimatedCard({required this.child});

  @override
  State<AnimatedCard> createState() => _AnimatedCardState();
}

class _AnimatedCardState extends State<AnimatedCard>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _animation;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(
      duration: Duration(milliseconds: 600),
      vsync: this,
    );
    _animation = CurvedAnimation(
      parent: _controller,
      curve: Curves.easeOut,
    );
    _controller.forward();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return FadeTransition(
      opacity: _animation,
      child: SlideTransition(
        position: Tween<Offset>(
          begin: Offset(0, 0.3),
          end: Offset.zero,
        ).animate(_animation),
        child: widget.child,
      ),
    );
  }
}
```

## 📊 Best Practices

### 1. Performance Optimization

```dart
// Use const constructors where possible
const NovaButton(
  text: 'Click me',
  onPressed: handleClick,
);

// Use RepaintBoundary for expensive widgets
RepaintBoundary(
  child: NovaCard(
    header: 'Complex Card',
    body: ExpensiveWidget(),
  ),
)
```

### 2. State Management

```dart
// Use Provider or Riverpod for theme management
final themeProvider = Provider<ThemeNotifier>((ref) {
  return ThemeNotifier();
});

// Access theme in widgets
final theme = ref.watch(themeProvider);
```

### 3. Accessibility

```dart
// Add semantic labels
NovaButton(
  text: 'Submit',
  onPressed: handleSubmit,
  isBlock: true,
  // Add semantics
  child: Semantics(
    label: 'Submit button',
    button: true,
    child: Text('Submit'),
  ),
)
```

## 🔗 Resources

- [Flutter Web Documentation](https://flutter.dev/docs/get-started/web)
- [NovaCSS Documentation](https://docs.novacss.com)
- [NovaCSS CDN](https://cdn.novacss.com)
- [Flutter + NovaCSS Examples](https://github.com/novacss/flutter-examples)

## 📝 Example Project Structure

```
flutter_app/
├── lib/
│   ├── components/
│   │   ├── nova_button.dart
│   │   ├── nova_card.dart
│   │   └── nova_form.dart
│   ├── providers/
│   │   └── theme_provider.dart
│   ├── screens/
│   │   └── home_screen.dart
│   └── main.dart
├── web/
│   ├── css/
│   │   └── nova.min.css
│   ├── js/
│   │   └── nova.theme.js
│   └── index.html
└── pubspec.yaml
```

This structure allows you to use NovaCSS for styling while keeping your Flutter components organized and maintainable.

