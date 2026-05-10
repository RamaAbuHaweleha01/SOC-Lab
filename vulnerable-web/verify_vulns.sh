#!/bin/bash

echo "Testing for common vulnerabilities..."

# Test 1: Check if website is accessible
if curl -s -o /dev/null -w "%{http_code}" http://localhost | grep -q "200"; then
    echo "✓ Website is accessible"
else
    echo "✗ Website is not accessible"
fi

# Test 2: Check for SQL injection vulnerability (basic test)
if curl -s "http://localhost/?id=1' OR '1'='1" | grep -qi "error\|mysql"; then
    echo "✓ Potential SQL injection vulnerability detected"
fi

# Test 3: List running containers
echo -e "\nRunning containers:"
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

echo -e "\nAccess the vulnerable website at:"
echo "http://localhost"
echo "\nFor OWASP Top 10 testing, try:"
echo "- SQL Injection: httplocalhost/?id=1' OR '1'='1"
echo "- XSS: http://localhost/?search=<script>alert(1)</script>"
echo "- Path Traversal: http://localhost/../../../../etc/passwd"



