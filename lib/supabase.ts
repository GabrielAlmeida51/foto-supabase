import { createClient } from '@supabase/supabase-js';

// IMPORTANTE: Substitua estas URLs pelas suas credenciais do Supabase
// Você pode encontrar essas informações no painel do Supabase em Settings > API
const supabaseUrl = 'https://your-project.supabase.co';
const supabaseAnonKey = 'your-anon-key-here';

// Verificar se as credenciais foram configuradas
const isConfigured = supabaseUrl !== 'https://your-project.supabase.co' && 
                    supabaseAnonKey !== 'your-anon-key-here' &&
                    supabaseUrl.includes('supabase.co') &&
                    supabaseAnonKey.length > 20;

if (!isConfigured) {
  console.warn('⚠️ ATENÇÃO: Configure suas credenciais do Supabase em lib/supabase.ts');
  console.warn('📝 Substitua supabaseUrl e supabaseAnonKey pelas suas credenciais reais');
  console.warn('🔗 Acesse: https://supabase.com → Settings → API');
}

// Criar cliente Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
export { isConfigured };
