# CABEK JavaScript SDK

Official JavaScript/TypeScript SDK for C.A.B.E.K. biometric authentication.

[![npm version](https://badge.fury.io/js/@cabek%2Fsdk.svg)](https://www.npmjs.com/package/@cabek/sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Installation

```bash
npm install @cabek/sdk
```

## Quick Start

```javascript
import CABEK from '@cabek/sdk';

// Initialize the SDK
const cabek = new CABEK({
  apiKey: 'your-api-key',
  environment: 'production'
});

// Authenticate a user
cabek.authenticate()
  .then(result => {
    console.log('User authenticated!', result);
  })
  .catch(error => {
    console.error('Authentication failed:', error);
  });
```

## Features

- 🔐 **Zero-Storage Authentication**: No biometric data stored anywhere
- ⚡ **Real-time Verification**: Continuous liveness detection
- 🛡️ **Quantum-Resistant**: Built with post-quantum cryptography
- 📱 **Multi-Device Support**: Works with various biometric sensors
- 🔄 **Event-Driven Architecture**: React to authentication state changes

## API Reference

### Initialize SDK

```javascript
const cabek = new CABEK({
  apiKey: 'your-api-key',        // Required: Your CABEK API key
  environment: 'production',      // Optional: 'development' | 'production'
  apiUrl: 'https://api.cabek.io' // Optional: Custom API endpoint
});
```

### Authentication

```javascript
// Start authentication
const result = await cabek.authenticate();

// Quick authentication helper
import { quickAuthenticate } from '@cabek/sdk';
const result = await quickAuthenticate('your-api-key');
```

### Event Handling

```javascript
// Listen for state changes
cabek.on('stateChange', (state) => {
  console.log('Authentication state:', state);
});

// Listen for errors
cabek.on('error', (error) => {
  console.error('Error occurred:', error);
});

// Listen for signal quality updates
cabek.on('signalQuality', (quality) => {
  console.log('Signal quality:', quality);
});
```

### Authentication States

```javascript
import { AuthenticationState } from '@cabek/sdk';

// Available states:
AuthenticationState.IDLE            // Waiting to start
AuthenticationState.AUTHENTICATING  // In progress
AuthenticationState.AUTHENTICATED   // Successfully authenticated
AuthenticationState.FAILED         // Authentication failed
AuthenticationState.LOCKED         // Session locked
```

### Device Types

```javascript
import { DeviceType } from '@cabek/sdk';

// Supported devices:
DeviceType.SMARTWATCH   // Smartwatch ECG sensor
DeviceType.CHEST_STRAP  // Chest strap monitor
DeviceType.PATCH       // Adhesive ECG patch
DeviceType.WEB         // Web-based sensor
```

## Error Handling

```javascript
import { CABEKException, AuthenticationException, ConnectionException } from '@cabek/sdk';

try {
  await cabek.authenticate();
} catch (error) {
  if (error instanceof AuthenticationException) {
    // Handle authentication errors
  } else if (error instanceof ConnectionException) {
    // Handle connection errors
  }
}
```

## TypeScript Support

The SDK is written in TypeScript and provides full type definitions:

```typescript
import CABEK, { AuthenticationResult, SignalQuality } from '@cabek/sdk';

const cabek = new CABEK({
  apiKey: process.env.CABEK_API_KEY!,
  environment: 'production'
});

const result: AuthenticationResult = await cabek.authenticate();
```

## Examples

### React Integration

```jsx
import { useState, useEffect } from 'react';
import CABEK from '@cabek/sdk';

function LoginButton() {
  const [cabek] = useState(() => new CABEK({ apiKey: 'your-key' }));
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  useEffect(() => {
    cabek.on('stateChange', (state) => {
      setIsAuthenticating(state === 'authenticating');
    });
  }, [cabek]);

  const handleLogin = async () => {
    try {
      await cabek.authenticate();
      // Redirect to dashboard
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    <button onClick={handleLogin} disabled={isAuthenticating}>
      {isAuthenticating ? 'Authenticating...' : 'Login with CABEK'}
    </button>
  );
}
```

## Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

## License

MIT License - see [LICENSE](LICENSE) for details.

## Support

- Documentation: [https://docs.cabek.io](https://docs.cabek.io)
- Email: support@cabek.io
- GitHub Issues: [https://github.com/alagbefranc/cabek-js-sdk/issues](https://github.com/alagbefranc/cabek-js-sdk/issues)

## Security

For security issues, please email security@cabek.io instead of using the issue tracker.
