from backend.main import root, health_check, system_status
from backend.app.core.database import SessionLocal

def test_root_endpoint():
    res = root()
    assert "NEXUS AI" in res["system"]
    assert res["status"] == "operational"
    assert res["version"] == "1.0.0"

def test_health_endpoint():
    db = SessionLocal()
    try:
        res = health_check(db)
        assert res["status"] == "healthy"
        assert res["database"] == "connected"
        assert "registered_users" in res
    finally:
        db.close()

def test_system_status_endpoint():
    db = SessionLocal()
    try:
        res = system_status(db)
        assert res["status"] == "operational"
        assert "metrics" in res
        assert "ai_model_registry" in res
        assert len(res["ai_model_registry"]) >= 5
    finally:
        db.close()
