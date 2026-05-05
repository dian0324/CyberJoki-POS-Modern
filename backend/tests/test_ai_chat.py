def test_ai_chat_uses_fallback_when_unconfigured(client):
    res = client.post("/api/v1/ai/chat", json={"message": "Bagaimana cara close shift?"})
    assert res.status_code == 200, res.text
    body = res.json()
    assert "sessionId" in body
    assert body["reply"]["role"] == "assistant"
    assert "AI helper belum dikonfigurasi" in body["reply"]["content"]


def test_ai_chat_returns_session_detail(client):
    res = client.post("/api/v1/ai/chat", json={"message": "halo"})
    assert res.status_code == 200
    session_id = res.json()["sessionId"]

    detail = client.get(f"/api/v1/ai/chat/sessions/{session_id}")
    assert detail.status_code == 200
    body = detail.json()
    assert body["id"] == session_id
    assert len(body["messages"]) == 2  # user + assistant
