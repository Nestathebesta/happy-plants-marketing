import { createClient } from '@supabase/supabase-js'

// Service role client for server-side operations (webhook handlers, admin tasks)
export function createServiceClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  )
}

// Alias for webhook usage
export const getServiceClient = createServiceClient
