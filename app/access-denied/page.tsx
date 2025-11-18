'use client';

import { useClerk } from '@clerk/nextjs';
import { useRouter, useSearchParams } from 'next/navigation';
import { Shield, Lock, UserX } from 'lucide-react';

export default function AccessDenied() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reason = searchParams.get('reason');
  const { signOut } = useClerk();

  const getContent = () => {
    switch (reason) {
      case 'insecure':
        return {
          icon: <Lock className="w-20 h-20 text-red-500" />,
          title: '🚫 HTTP Blocked - HTTPS Required',
          message: 'This application STRICTLY requires HTTPS for ALL connections. HTTP is completely blocked.',
          details: 'This app enforces HTTPS-only access with NO exceptions (including localhost). You MUST use a secure tunnel (ngrok/Cloudflare). Run "npm run dev:secure" and access via the HTTPS URL only.',
        };
      case 'not-whitelisted':
        return {
          icon: <UserX className="w-20 h-20 text-red-500" />,
          title: 'Access Not Authorized',
          message: 'Your account is not authorized to access this application.',
          details: 'This application uses a whitelist system. Please contact your administrator to request access.',
        };
      default:
        return {
          icon: <Shield className="w-20 h-20 text-red-500" />,
          title: 'Access Denied',
          message: 'You do not have permission to access this resource.',
          details: 'If you believe this is an error, please contact your administrator.',
        };
    }
  };

  const content = getContent();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-red-50 to-red-100 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 space-y-6">
          {/* Icon */}
          <div className="flex justify-center">
            {content.icon}
          </div>

          {/* Title */}
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {content.title}
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              {content.message}
            </p>
          </div>

          {/* Details Box */}
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              {content.details}
            </p>
          </div>

          {/* Error Code */}
          <div className="text-center">
            <p className="text-sm font-mono text-gray-500 dark:text-gray-400">
              Error Code: {reason ? reason.toUpperCase() : 'ACCESS_DENIED'}
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            {reason === 'not-whitelisted' && (
              <button
                type="button"
                onClick={async () => {
                  await signOut();
                  router.push('/sign-in');
                }}
                className="block w-full py-3 px-4 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium text-center transition-colors"
              >
                Try Different Account
              </button>
            )}
            <a
              href="mailto:admin@example.com"
              className="block w-full py-3 px-4 border-2 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300 rounded-lg font-medium text-center transition-colors"
            >
              Contact Administrator
            </a>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          Protected by secure authentication and encryption
        </p>
      </div>
    </div>
  );
}

