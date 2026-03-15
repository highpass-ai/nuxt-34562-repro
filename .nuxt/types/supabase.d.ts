declare module '#supabase/server' {
  const serverSupabaseClient: typeof import('/private/tmp/nuxt-repro/node_modules/@nuxtjs/supabase/dist/runtime/server/services').serverSupabaseClient
  const serverSupabaseServiceRole: typeof import('/private/tmp/nuxt-repro/node_modules/@nuxtjs/supabase/dist/runtime/server/services').serverSupabaseServiceRole
  const serverSupabaseUser: typeof import('/private/tmp/nuxt-repro/node_modules/@nuxtjs/supabase/dist/runtime/server/services').serverSupabaseUser
  const serverSupabaseSession: typeof import('/private/tmp/nuxt-repro/node_modules/@nuxtjs/supabase/dist/runtime/server/services').serverSupabaseSession
}