#!/bin/bash
# Quick Start Guide for AsthmaCare AI

echo "🚀 AsthmaCare AI - Quick Start Setup"
echo "===================================="
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install Node.js and npm first."
    exit 1
fi

echo "📦 Installing dependencies..."
npm install

echo ""
echo "✅ Installation complete!"
echo ""
echo "🎯 Next steps:"
echo "1. Run 'npm start' to start the development server"
echo "2. Press 'i' for iOS Simulator or 'a' for Android Emulator"
echo "3. Or scan the QR code with Expo Go app on your device"
echo ""
echo "📱 Available Scripts:"
echo "  npm start     - Start development server"
echo "  npm run ios   - Run on iOS Simulator"
echo "  npm run android - Run on Android Emulator"
echo "  npm run web   - Run on web browser"
echo ""
echo "🎨 App Features:"
echo "  ✓ Audio Recording with AI Analysis"
echo "  ✓ Real-time Risk Assessment"
echo "  ✓ Food Recommendations"
echo "  ✓ First Aid Guide"
echo "  ✓ Assessment History"
echo "  ✓ Emergency Contact Management"
echo ""
echo "📚 Documentation:"
echo "  See README_COMPLETE.md for detailed information"
echo ""
