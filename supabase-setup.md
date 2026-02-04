# Supabase Setup Guide

## 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up / Log in
3. Create a new project
4. Wait for the project to be provisioned

## 2. Get Your Credentials

1. Go to Project Settings → API
2. Copy your:
   - Project URL (this is your `VITE_SUPABASE_URL`)
   - `anon` `public` key (this is your `VITE_SUPABASE_ANON_KEY`)

## 3. Set Environment Variables

Create a `.env` file in the root of your project:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 4. Create Database Schema

Run the SQL migration in Supabase:

1. Go to SQL Editor in your Supabase dashboard
2. Copy the contents of `supabase/migrations/001_create_profiles_table.sql`
3. Run the SQL script
4. This will create:
   - `profiles` table to store user profile information
   - Row Level Security (RLS) policies
   - Trigger to automatically create profile when user signs up

## 5. Configure Authentication

In Supabase Dashboard → Authentication → Settings:

1. **Site URL**: Set to your frontend URL (e.g., `http://localhost:5173`)
2. **Redirect URLs**: Add your frontend URLs (e.g., `http://localhost:5173/**`)
3. **Enable Email Auth**: Make sure email authentication is enabled

## 6. (Optional) Email Templates

Customize email templates in Authentication → Email Templates:
- Confirm signup
- Reset password
- Magic link

## Notes

- The `profiles` table is automatically populated when a user signs up via the trigger
- Row Level Security ensures users can only access their own profiles
- The username is extracted from user metadata or email if not provided

