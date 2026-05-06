"""Product CRUD endpoint tests."""

from app.core.security import hash_password
from app.models.user import User


def _login(client, db_session) -> str:
    user = User(
        name="Admin Test",
        email="admin@cyberjoki.com",
        hashed_password=hash_password("admin1234"),
        is_superuser=True,
    )
    db_session.add(user)
    db_session.commit()
    res = client.post(
        "/api/v1/auth/login",
        json={"email": "admin@cyberjoki.com", "password": "admin1234"},
    )
    return res.json()["accessToken"]


def _headers(token: str) -> dict[str, str]:
    return {"Authorization": f"Bearer {token}"}


def test_create_and_list_product(client, db_session):
    token = _login(client, db_session)
    payload = {
        "sku": "SKU-001",
        "name": "Kopi Luwak 100g",
        "category": "Minuman",
        "unit": "pcs",
        "buy_price": 25000,
        "sell_price": 35000,
        "stock": 50,
    }
    res = client.post("/api/v1/products", json=payload, headers=_headers(token))
    assert res.status_code == 201
    product = res.json()
    assert product["sku"] == "SKU-001"
    assert product["name"] == "Kopi Luwak 100g"
    assert product["sell_price"] == 35000
    assert product["status"] == "active"

    res = client.get("/api/v1/products", headers=_headers(token))
    assert res.status_code == 200
    body = res.json()
    assert body["total"] == 1
    assert len(body["items"]) == 1


def test_get_product_detail(client, db_session):
    token = _login(client, db_session)
    create_res = client.post(
        "/api/v1/products",
        json={"sku": "SKU-002", "name": "Teh Botol", "sell_price": 5000},
        headers=_headers(token),
    )
    product_id = create_res.json()["id"]

    res = client.get(f"/api/v1/products/{product_id}", headers=_headers(token))
    assert res.status_code == 200
    assert res.json()["name"] == "Teh Botol"


def test_update_product(client, db_session):
    token = _login(client, db_session)
    create_res = client.post(
        "/api/v1/products",
        json={"sku": "SKU-003", "name": "Aqua 600ml", "sell_price": 3000},
        headers=_headers(token),
    )
    product_id = create_res.json()["id"]

    res = client.put(
        f"/api/v1/products/{product_id}",
        json={"sell_price": 4000, "stock": 100},
        headers=_headers(token),
    )
    assert res.status_code == 200
    assert res.json()["sell_price"] == 4000
    assert res.json()["stock"] == 100


def test_delete_product(client, db_session):
    token = _login(client, db_session)
    create_res = client.post(
        "/api/v1/products",
        json={"sku": "SKU-004", "name": "Indomie Goreng", "sell_price": 3500},
        headers=_headers(token),
    )
    product_id = create_res.json()["id"]

    res = client.delete(f"/api/v1/products/{product_id}", headers=_headers(token))
    assert res.status_code == 204

    res = client.get(f"/api/v1/products/{product_id}", headers=_headers(token))
    assert res.status_code == 404


def test_product_search(client, db_session):
    token = _login(client, db_session)
    client.post(
        "/api/v1/products",
        json={"sku": "SKU-A1", "name": "Kopi Hitam", "sell_price": 5000},
        headers=_headers(token),
    )
    client.post(
        "/api/v1/products",
        json={"sku": "SKU-A2", "name": "Teh Manis", "sell_price": 3000},
        headers=_headers(token),
    )

    res = client.get("/api/v1/products?search=Kopi", headers=_headers(token))
    assert res.status_code == 200
    assert res.json()["total"] == 1
    assert res.json()["items"][0]["name"] == "Kopi Hitam"


def test_products_require_auth(client):
    res = client.get("/api/v1/products")
    assert res.status_code == 401
