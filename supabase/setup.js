// This script helps set up your Supabase database with the required tables and RLS policies
// Run this in your browser console after setting up your Supabase project

const setupDatabase = async () => {
  // Enable required extensions
  await supabase.rpc('create_extension', { extension_name: 'uuid-ossp' });
  await supabase.rpc('create_extension', { extension_name: 'pgcrypto' });

  // Create profiles table
  const { error: profileError } = await supabase.rpc('create_table', {
    table_name: 'profiles',
    columns: [
      'id uuid references auth.users on delete cascade not null primary key',
      'full_name text',
      'phone text unique',
      'email text unique',
      'role text not null default \'tenant\'',
      'created_at timestamp with time zone default timezone(\'utc\'::text, now()) not null',
      'updated_at timestamp with time zone default timezone(\'utc\'::text, now()) not null'
    ]
  });

  if (profileError) {
    console.error('Error creating profiles table:', profileError);
    return;
  }

  // Enable RLS on profiles table
  await supabase.rpc('enable_rls', { table_name: 'profiles' });

  console.log('Database setup completed successfully!');
};

// Run the setup
setupDatabase().catch(console.error);
