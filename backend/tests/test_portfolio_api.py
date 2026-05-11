"""
Backend API tests for Meghashyam Portfolio API.
Covers: health, contact CRUD, validation, legacy status endpoints.
"""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
if not BASE_URL:
    # Read from frontend .env as fallback
    with open("/app/frontend/.env") as f:
        for line in f:
            if line.startswith("REACT_APP_BACKEND_URL="):
                BASE_URL = line.split("=", 1)[1].strip().rstrip("/")
                break

API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# -------- Health --------
class TestHealth:
    def test_health_endpoint(self, session):
        r = session.get(f"{API}/health", timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data.get("status") == "healthy"
        assert "service" in data

    def test_root_endpoint(self, session):
        r = session.get(f"{API}/", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "ok"


# -------- Contact endpoints --------
class TestContact:
    def test_contact_post_success_and_persistence(self, session):
        unique = uuid.uuid4().hex[:8]
        payload = {
            "name": f"TEST_User_{unique}",
            "email": f"test_{unique}@example.com",
            "subject": f"TEST subject {unique}",
            "message": f"TEST hello from pytest {unique}",
        }
        r = session.post(f"{API}/contact", json=payload, timeout=20)
        assert r.status_code == 200, r.text
        data = r.json()
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"].lower()
        assert data["subject"] == payload["subject"]
        assert data["message"] == payload["message"]
        assert "created_at" in data
        assert "_id" not in data

        # GET to verify persistence
        list_r = session.get(f"{API}/contact?limit=200", timeout=20)
        assert list_r.status_code == 200
        items = list_r.json()
        assert isinstance(items, list)
        # newest first - find our submission
        match = next((it for it in items if it.get("id") == data["id"]), None)
        assert match is not None, "Created submission not found in list"
        assert match["email"] == payload["email"].lower()
        # _id must be excluded
        for it in items:
            assert "_id" not in it

    def test_contact_newest_first(self, session):
        # create two submissions
        ids = []
        for i in range(2):
            u = uuid.uuid4().hex[:8]
            r = session.post(
                f"{API}/contact",
                json={
                    "name": f"TEST_Order_{u}",
                    "email": f"order_{u}@example.com",
                    "subject": "",
                    "message": f"order {i}",
                },
                timeout=20,
            )
            assert r.status_code == 200
            ids.append(r.json()["id"])

        list_r = session.get(f"{API}/contact?limit=200", timeout=20)
        assert list_r.status_code == 200
        items = list_r.json()
        # latest of our two should appear before the earlier one
        pos = {}
        for idx, it in enumerate(items):
            if it["id"] in ids:
                pos[it["id"]] = idx
        assert ids[1] in pos and ids[0] in pos
        assert pos[ids[1]] < pos[ids[0]], "Submissions not sorted newest first"

    def test_contact_invalid_email_returns_422(self, session):
        r = session.post(
            f"{API}/contact",
            json={
                "name": "TEST_Bad",
                "email": "not-an-email",
                "subject": "x",
                "message": "hi",
            },
            timeout=20,
        )
        assert r.status_code == 422, r.text

    def test_contact_missing_name_returns_422(self, session):
        r = session.post(
            f"{API}/contact",
            json={
                "email": "good@example.com",
                "subject": "x",
                "message": "hi",
            },
            timeout=20,
        )
        assert r.status_code == 422, r.text

    def test_contact_missing_message_returns_422(self, session):
        r = session.post(
            f"{API}/contact",
            json={
                "name": "TEST_NoMsg",
                "email": "good@example.com",
                "subject": "x",
            },
            timeout=20,
        )
        assert r.status_code == 422, r.text

    def test_contact_empty_name_returns_422(self, session):
        r = session.post(
            f"{API}/contact",
            json={
                "name": "",
                "email": "good@example.com",
                "message": "hi",
            },
            timeout=20,
        )
        assert r.status_code == 422, r.text


# -------- Legacy status endpoints --------
class TestStatusLegacy:
    def test_post_status(self, session):
        r = session.post(
            f"{API}/status",
            json={"client_name": "TEST_pytest"},
            timeout=20,
        )
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["client_name"] == "TEST_pytest"
        assert "id" in data
        assert "timestamp" in data

    def test_get_status(self, session):
        r = session.get(f"{API}/status", timeout=20)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        for d in data:
            assert "_id" not in d


# -------- Static asset (resume) --------
class TestStatic:
    def test_resume_pdf_downloadable(self, session):
        r = session.get(f"{BASE_URL}/Meghashyam_Resume.pdf", timeout=20)
        assert r.status_code == 200, f"Resume not served. status={r.status_code}"
        # PDF magic
        assert r.content[:4] == b"%PDF", "Returned file is not a PDF"

    def test_og_image_served(self, session):
        # Iteration 2: OG image 1200x630
        r = session.get(f"{BASE_URL}/og-image.png", timeout=20)
        assert r.status_code == 200, f"OG image not served. status={r.status_code}"
        ctype = r.headers.get("content-type", "")
        assert "image/png" in ctype, f"Wrong content-type: {ctype}"
        # PNG magic bytes
        assert r.content[:8] == b"\x89PNG\r\n\x1a\n", "Not a valid PNG"


# -------- SEO meta tags in index.html --------
class TestSEO:
    def test_html_has_og_and_jsonld(self, session):
        r = session.get(f"{BASE_URL}/", timeout=20)
        assert r.status_code == 200
        html = r.text
        # OG tags
        assert 'property="og:title"' in html
        assert 'property="og:description"' in html
        assert 'property="og:image"' in html
        # Twitter
        assert 'name="twitter:card"' in html
        # JSON-LD Person
        assert 'application/ld+json' in html
        assert '"@type": "Person"' in html or '"@type":"Person"' in html
