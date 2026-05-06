"""Auth endpoint tests."""

from app.core.security import hash_password
from app.models.user import User


def _seed_user(db_session, email="admin@cyberjoki.com", password="admin1234", is_superuser=True):
    user = User(
        name="Admin Test",
        email=email,
        hashed_password=hash_password(password),
        is_superuser=is_superuser,
    )
    db_session.add(user)
    db_session.commit()
    db_session.refresh(user)
    return user


def test_login_success(client, db_session):
    _seed_user(db_session)
    res = client.post(
        "/api/v1/auth/login",
        json={"email": "admin@cyberjoki.com", "password": "admin1234"},
    )
    assert res.status_code == 200
    body = res.json()
    assert "accessToken" in body
    assert "refreshToken" in body
    assert body["user"]["email"] == "admin@cyberjoki.com"
    assert body["user"]["is_superuser"] is True


def test_login_wrong_password(client, db_session):
    _seed_user(db_session)
    res = client.post(
        "/api/v1/auth/login",
        json={"email": "admin@cyberjoki.com", "password": "wrong"},
    )
    assert res.status_code == 401


def test_login_nonexistent_email(client):
    res = client.post(
        "/api/v1/auth/login",
        json={"email": "nobody@cyberjoki.com", "password": "whatever"},
    )
    assert res.status_code == 401


def test_me_authenticated(client, db_session):
    _seed_user(db_session)
    login_res = client.post(
        "/api/v1/auth/login",
        json={"email": "admin@cyberjoki.com", "password": "admin1234"},
    )
    token = login_res.json()["accessToken"]
    res = client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert res.status_code == 200
    assert res.json()["email"] == "admin@cyberjoki.com"


def test_me_unauthenticated(client):
    res = client.get("/api/v1/auth/me")
    assert res.status_code == 401


def test_refresh_token(client, db_session):
    _seed_user(db_session)
    login_res = client.post(
        "/api/v1/auth/login",
        json={"email": "admin@cyberjoki.com", "password": "admin1234"},
    )
    refresh_token = login_res.json()["refreshToken"]
    res = client.post("/api/v1/auth/refresh", json={"refresh_token": refresh_token})
    assert res.status_code == 200
    body = res.json()
    assert "accessToken" in body
    assert "refreshToken" in body


def test_refresh_with_invalid_token(client):
    res = client.post("/api/v1/auth/refresh", json={"refresh_token": "invalid.token.here"})
    assert res.status_code == 401
