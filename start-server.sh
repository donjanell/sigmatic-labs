#!/bin/bash

# Simple test server for Sigmatic Labs website
# This script starts a local web server to test the separated files

echo "=========================================="
echo "Sigmatic Labs Website Test Server"
echo "=========================================="
echo ""
echo "Starting local web server..."
echo ""

# Change to website directory
cd "$(dirname "$0")/website"

# Check if Python 3 is available
if command -v python3 &> /dev/null; then
    echo "✓ Using Python 3"
    echo ""
    echo "Server running at: http://localhost:8080"
    echo "Press Ctrl+C to stop"
    echo ""
    python3 -m http.server 8080
elif command -v python &> /dev/null; then
    echo "✓ Using Python 2"
    echo ""
    echo "Server running at: http://localhost:8080"
    echo "Press Ctrl+C to stop"
    echo ""
    python -m SimpleHTTPServer 8080
elif command -v php &> /dev/null; then
    echo "✓ Using PHP"
    echo ""
    echo "Server running at: http://localhost:8080"
    echo "Press Ctrl+C to stop"
    echo ""
    php -S localhost:8080
else
    echo "❌ Error: No suitable web server found"
    echo ""
    echo "Please install one of the following:"
    echo "  - Python 3: brew install python3"
    echo "  - PHP: brew install php"
    echo "  - Node.js: brew install node (then: npx http-server)"
    echo ""
    echo "Or use Firebase:"
    echo "  firebase serve"
    exit 1
fi
