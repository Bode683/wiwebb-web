import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function Users() {
  // Static demo content only

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Users</h2>
      </div>

      <Card className="border border-gray-200 dark:border-gray-700">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="bg-primary-50 dark:bg-primary-900/30 p-3 rounded-full">
            <AlertCircle className="h-8 w-8 text-primary-600 dark:text-primary-400" />
          </div>
          <h3 className="mt-4 text-xl font-medium text-gray-800 dark:text-white">Users Module</h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400 text-center max-w-md">
            This user management module is coming soon. Here you'll be able to manage WiFi users, 
            assign them to tenants, and control their access permissions.
          </p>
          <button className="mt-6 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 inline-block mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
            </svg>
            Get notified when ready
          </button>
        </CardContent>
      </Card>
    </div>
  );
}