from typing import Optional

from supabase import Client, create_client

from app.core.config import get_settings

_settings = get_settings()

# Service-role client bypasses RLS. Use ONLY for admin/trusted server-side
# operations, never for user-scoped requests.
_service_client: Optional[Client] = None


def get_service_supabase_client() -> Client:
    """Return a Supabase client using the service-role key (bypasses RLS)."""
    global _service_client
    if _service_client is None:
        _service_client = create_client(
            _settings.supabase_url, _settings.supabase_service_role_key
        )
    return _service_client


def get_user_supabase_client(access_token: str) -> Client:
    """Return a Supabase client scoped to a user's JWT (respects RLS)."""
    return create_client(
        _settings.supabase_url,
        _settings.supabase_anon_key,
        options={"global": {"headers": {"Authorization": f"Bearer {access_token}"}}},
    )

