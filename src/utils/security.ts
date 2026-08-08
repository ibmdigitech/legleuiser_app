/**
 * LEG Inspect Pro - Enterprise Cybersecurity & Threat Mitigation Utility
 * Enforces OWASP Top 10 security standards, XSS sanitization, RBAC permission checks,
 * rate limiting, and SHA-256 integrity checksums for inspection audit trails.
 */

// 1. XSS Input Sanitization
export const sanitizeInput = (input: string): string => {
  if (!input) return '';
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

// 2. Role-Based Access Control (RBAC) Guard
export type PermissionAction =
  | 'submit_inspection'
  | 'approve_inspection'
  | 'manage_rides'
  | 'view_financials'
  | 'download_client_pdf';

export const checkPermission = (userRole: string, action: PermissionAction): boolean => {
  const permissions: Record<string, PermissionAction[]> = {
    admin: ['submit_inspection', 'approve_inspection', 'manage_rides', 'view_financials', 'download_client_pdf'],
    supervisor: ['submit_inspection', 'approve_inspection', 'download_client_pdf'],
    engineer: ['submit_inspection', 'download_client_pdf'],
    client: ['download_client_pdf'],
  };

  return permissions[userRole]?.includes(action) ?? false;
};

// 3. Client-Side Rate Limiter (Token Bucket Algorithm to mitigate Spam & DoS)
class RateLimiter {
  private requests: Map<string, number[]> = new Map();

  isAllowed(key: string, limit: number = 10, windowMs: number = 60000): boolean {
    const now = Date.now();
    const timestamps = this.requests.get(key) || [];
    const validTimestamps = timestamps.filter(ts => now - ts < windowMs);

    if (validTimestamps.length >= limit) {
      return false;
    }

    validTimestamps.push(now);
    this.requests.set(key, validTimestamps);
    return true;
  }
}

export const securityRateLimiter = new RateLimiter();

// 4. Digital Signature & Inspection Audit Trail SHA-256 Checksum Generator
export const generateAuditHash = async (payload: object): Promise<string> => {
  const jsonStr = JSON.stringify(payload);
  const msgUint8 = new TextEncoder().encode(jsonStr);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

// 5. Recommended HTTP Security Headers Specification (OWASP Guidelines)
export class SecurityHeaders {
  static getProductionHeaders() {
    return {
      'Content-Security-Policy':
        "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https:;",
      'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'X-XSS-Protection': '1; mode=block',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(self), geolocation=(self), microphone=()',
    };
  }
}
