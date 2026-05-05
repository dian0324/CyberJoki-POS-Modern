def test_create_and_list_ticket(client):
    payload = {
        "subject": "Tidak bisa close shift",
        "category": "pos",
        "priority": "high",
        "message": "Setelah sync stok, tombol Close Shift tidak respons.",
    }
    res = client.post("/api/v1/support/tickets", json=payload)
    assert res.status_code == 201, res.text
    ticket = res.json()
    assert ticket["subject"] == payload["subject"]
    assert ticket["status"] == "open"

    res = client.get("/api/v1/support/tickets")
    assert res.status_code == 200
    assert any(t["id"] == ticket["id"] for t in res.json())

    res = client.patch(
        f"/api/v1/support/tickets/{ticket['id']}/status",
        json={"status": "in_progress", "note": "Triage in progress"},
    )
    assert res.status_code == 200
    assert res.json()["status"] == "in_progress"


def test_get_ticket_not_found(client):
    res = client.get("/api/v1/support/tickets/does-not-exist")
    assert res.status_code == 404


def test_validation_short_subject(client):
    res = client.post(
        "/api/v1/support/tickets",
        json={"subject": "ab", "category": "bug", "priority": "low", "message": "short"},
    )
    assert res.status_code == 422
