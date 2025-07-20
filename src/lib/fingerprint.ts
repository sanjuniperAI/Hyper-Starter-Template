/**
 * @version v1.0.0
 * Device Fingerprinting Utilities
 */
export function getOrCreateFingerprint(): string {
  const stored = localStorage.getItem('device_fingerprint');
  
  if (stored) {
    console.log('📱 Using existing fingerprint:', stored);
    return stored;
  }

  // Generate new fingerprint
  const fingerprint = generateFingerprint();
  localStorage.setItem('device_fingerprint', fingerprint);
  console.log('🆕 Created new fingerprint:', fingerprint);
  
  return fingerprint;
}

function generateFingerprint(): string {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  if (ctx) {
    ctx.textBaseline = 'top';
    ctx.font = '14px Arial';
    ctx.fillText('Fingerprint test', 2, 2);
  }

  const components = [
    navigator.userAgent,
    navigator.language,
    screen.width + 'x' + screen.height,
    new Date().getTimezoneOffset().toString(),
    canvas.toDataURL(),
    navigator.hardwareConcurrency?.toString() || '0',
    navigator.deviceMemory?.toString() || '0'
  ];

  // Simple hash function
  let hash = 0;
  const str = components.join('|');
  
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }

  // Convert to positive hex string
  return Math.abs(hash).toString(16);
}