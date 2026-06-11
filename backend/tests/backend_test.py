"""Backend API tests for NewWaysToday — The Hundredth Monkey."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://website-maker-581.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
class TestHealth:
    def test_root_api(self, session):
        r = session.get(f"{API}/")
        assert r.status_code == 200
        assert "alive" in r.json().get("message", "").lower()


# ---------- Signup CRUD ----------
class TestSignup:
    def test_signup_success(self, session):
        email = f"test_{uuid.uuid4().hex[:8]}@example.com"
        r = session.post(f"{API}/signup", json={"name": "Imo", "email": email, "why": "to wash potatoes"})
        assert r.status_code == 200, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str)
        assert data["email"] == email
        assert "created_at" in data
        assert data["name"] == "Imo"
        assert data["why"] == "to wash potatoes"

    def test_signup_idempotent_same_email(self, session):
        email = f"test_idemp_{uuid.uuid4().hex[:8]}@example.com"
        r1 = session.post(f"{API}/signup", json={"email": email, "name": "First"})
        assert r1.status_code == 200
        id1 = r1.json()["id"]

        # Same email — should return SAME id, NOT create duplicate
        r2 = session.post(f"{API}/signup", json={"email": email, "name": "Second"})
        assert r2.status_code == 200
        id2 = r2.json()["id"]
        assert id1 == id2, "Idempotency broken — different id for same email"

        # Count should only have one record for this email
        list_r = session.get(f"{API}/signups")
        assert list_r.status_code == 200
        matches = [s for s in list_r.json() if s["email"] == email]
        assert len(matches) == 1, f"Duplicate created: {len(matches)} rows for {email}"

    def test_signup_case_insensitive_email(self, session):
        base = f"case_{uuid.uuid4().hex[:8]}"
        r1 = session.post(f"{API}/signup", json={"email": f"{base}@test.com"})
        r2 = session.post(f"{API}/signup", json={"email": f"{base.upper()}@TEST.COM"})
        assert r1.status_code == 200 and r2.status_code == 200
        assert r1.json()["id"] == r2.json()["id"], "Email should be normalized lowercase"

    def test_signup_invalid_email(self, session):
        r = session.post(f"{API}/signup", json={"email": "not-an-email"})
        assert r.status_code == 422

    def test_signup_missing_email(self, session):
        r = session.post(f"{API}/signup", json={"name": "no email"})
        assert r.status_code == 422

    def test_signups_count_increments(self, session):
        c1 = session.get(f"{API}/signups/count").json()["count"]
        email = f"count_{uuid.uuid4().hex[:8]}@example.com"
        session.post(f"{API}/signup", json={"email": email})
        c2 = session.get(f"{API}/signups/count").json()["count"]
        assert c2 == c1 + 1

        # Same email again — count must NOT change
        session.post(f"{API}/signup", json={"email": email})
        c3 = session.get(f"{API}/signups/count").json()["count"]
        assert c3 == c2, "Idempotent signup must not increment count"

    def test_list_signups_returns_array(self, session):
        r = session.get(f"{API}/signups")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        if data:
            row = data[0]
            assert "id" in row and "email" in row and "created_at" in row
            assert "_id" not in row, "Mongo _id leaked into API response"
