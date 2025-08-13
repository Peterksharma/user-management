import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;


export const supabase = createClient(supabaseUrl!, supabaseAnonKey!);

// Helper function to test database connection
export const testDatabaseConnection = async () => {
    try {
 
        // Test basic connection
        const { data: testData, error: testError } = await supabase
            .from('users')
            .select('count')
            .limit(1);

        if (testError) {
            return { success: false, error: testError.message };
        }
        // Test getting actual user data
        const { data: users, error: usersError } = await supabase
            .from('users')
            .select('*')
            .limit(5);

        // Test services table
        const { data: services, error: servicesError } = await supabase
            .from('services')
            .select('*')
            .limit(5);

        if (servicesError) {
            console.error('❌ Services query failed:', servicesError);
        } else {
            console.log('🔧 Services data:', services);
            console.log('📈 Total services found:', services?.length || 0);
        }

        // Test user_services relationship
        const { data: userServices, error: userServicesError } = await supabase
            .from('user_services')
            .select(`
                *,
                users (first_name, last_name, email),
                services (name, category, cost)
            `)
            .limit(5);

        return { success: true, data: { users, services, userServices } };

    } catch (error) {
        return { 
            success: false, 
            error: error instanceof Error ? error.message : 'Unknown error' 
        };
    }
};
