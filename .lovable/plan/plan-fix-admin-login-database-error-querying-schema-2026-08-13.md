# Plan - Fix Admin Login "Database error querying schema"

The issue is a 500 Internal Server Error from the Supabase Auth service (`/auth/v1/token`) with the message "Database error querying schema". This error usually indicates that the Auth engine is failing to resolve internal objects, often due to corrupted `search_path` settings or missing permissions on essential schemas.

## Proposed Changes

### Database Repairs (Supabase Migrations)

- **Consolidate Role Permissions**: Ensure `authenticator`, `service_role`, and `postgres` have identical and correct `search_path` settings.
- **Grant Broad Schema Access**: Explicitly grant `USAGE` on `public`, `auth`, and `extensions` to the `authenticator` role and `PUBLIC` pseudo-role to ensure internal lookups succeed.
- **Verify Public Types**: Ensure that custom types like `app_role` in the `public` schema are accessible to all roles involved in the auth flow.
- **Schema Sanitization**: Check for and remove any lingering broken triggers or functions in the `auth` schema that might have survived previous cleanup attempts.

### Infrastructure Validation

- **Diagnostic Execution**: Run a series of low-level PostgreSQL checks to verify the state of the `auth` and `public` schemas after the migration.
- **End-to-End Verification**: Use a Playwright script to perform a real login attempt with `admin@enkindle.com` and verify redirection to the `/admin` dashboard.

## Technical details

- **Migration Strategy**: Use `ALTER ROLE ... SET search_path` to standardize environments.
- **Permission Block**:
  ```sql
  GRANT USAGE ON SCHEMA public, auth, extensions TO authenticator;
  GRANT USAGE ON SCHEMA public, auth, extensions TO authenticated;
  GRANT USAGE ON SCHEMA public, auth, extensions TO anon;
  GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
  ```
- **Verification Tooling**: Playwright will capture network response bodies to ensure the 500 error is resolved and the 200 OK with a valid JWT is received.

## Verification Plan

### Automated Tests
- Run `check_login.py` to simulate the full authentication flow.
- Capture screenshots of the login success state.
- Inspect the `/auth/v1/token` response for successful token generation.

### Manual Verification
- Access `https://myenkindlecandle.com/admin/login`
- Log in with `admin@enkindle.com` / `Atelier2026!`
- Confirm the dashboard at `/admin` loads without database errors.
