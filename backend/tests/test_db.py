import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from backend.app.core.database import Base
from backend.app.core.security import get_password_hash, verify_password, create_access_token, decode_access_token
from backend.app.models import (
    User, UserRole,
    Location,
    Incident, IncidentPriority, IncidentStatus,
    Report, ReportSource, ReportLanguage,
    Evidence, EvidenceType,
    AIAnalysis, AnalysisType, AnalysisStatus,
    RescueTeam, TeamAvailability,
    Assignment, AssignmentStatus,
    Notification, NotificationType,
    AuditLog,
    ModelRegistry
)
from datetime import datetime, timezone

# Use an in-memory SQLite database for isolated test execution
SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"

@pytest.fixture
def db_session():
    engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
    Base.metadata.create_all(bind=engine)
    TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    session = TestingSessionLocal()
    try:
        yield session
    finally:
        session.close()
        Base.metadata.drop_all(bind=engine)

def test_password_hashing_and_jwt():
    plain = "Secur3P@ssw0rd!"
    hashed = get_password_hash(plain)
    assert hashed != plain
    assert verify_password(plain, hashed) is True
    assert verify_password("wrong_password", hashed) is False

    # Test JWT token creation and decoding
    token = create_access_token(subject="user_123", role="operator")
    decoded = decode_access_token(token)
    assert decoded is not None
    assert decoded["sub"] == "user_123"
    assert decoded["role"] == "operator"

def test_database_all_models_crud(db_session):
    # 1. User
    user = User(
        username="testoperator",
        email="operator@test.com",
        phone_number="+91-9999999999",
        hashed_password=get_password_hash("Pass@123"),
        full_name="Test Operator",
        role=UserRole.OPERATOR
    )
    db_session.add(user)
    db_session.commit()
    assert user.id is not None

    # 2. Location
    loc = Location(
        latitude=12.9716,
        longitude=77.5946,
        address="MG Road",
        city="Bengaluru",
        district="Bengaluru Urban",
        state="Karnataka"
    )
    db_session.add(loc)
    db_session.commit()
    assert loc.id is not None

    # 3. Incident
    incident = Incident(
        incident_number="NEXUS-TEST-0001",
        title="Urban Flood Detected",
        description="Water logging near metro station",
        category="flooded_road",
        priority=IncidentPriority.P1,
        status=IncidentStatus.VERIFIED,
        location_id=loc.id,
        verified_by_user_id=user.id
    )
    db_session.add(incident)
    db_session.commit()
    assert incident.id is not None

    # 4. Report
    report = Report(
        report_number="REP-TEST-0001",
        incident_id=incident.id,
        citizen_user_id=user.id,
        raw_text="Water is rising rapidly on MG Road",
        source_type=ReportSource.WEB,
        language=ReportLanguage.EN,
        location_id=loc.id,
        original_timestamp=datetime.now(timezone.utc)
    )
    db_session.add(report)
    db_session.commit()
    assert report.id is not None

    # 5. Evidence
    evidence = Evidence(
        report_id=report.id,
        incident_id=incident.id,
        file_path="/uploads/test.jpg",
        file_type=EvidenceType.IMAGE,
        file_size_bytes=1024,
        mime_type="image/jpeg",
        sha256_hash="e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
        uploader_user_id=user.id
    )
    db_session.add(evidence)
    db_session.commit()
    assert evidence.id is not None

    # 6. AI Analysis
    ai = AIAnalysis(
        evidence_id=evidence.id,
        report_id=report.id,
        incident_id=incident.id,
        analysis_type=AnalysisType.VISION,
        model_name="YOLO11",
        model_version="11.0",
        structured_output={"classes": ["flooded_road"], "confidence": 0.94},
        confidence_score=0.94,
        status=AnalysisStatus.COMPLETED
    )
    db_session.add(ai)
    db_session.commit()
    assert ai.id is not None

    # 7. Rescue Team
    team = RescueTeam(
        team_code="TEAM-TEST-01",
        name="Rapid Action Force 1",
        leader_name="Test Commander",
        contact_phone="+91-8888888888",
        current_location_id=loc.id,
        capabilities=["water_rescue", "evacuation"],
        availability=TeamAvailability.AVAILABLE,
        capacity=10
    )
    db_session.add(team)
    db_session.commit()
    assert team.id is not None

    # 8. Assignment
    assignment = Assignment(
        incident_id=incident.id,
        rescue_team_id=team.id,
        assigned_by_user_id=user.id,
        status=AssignmentStatus.DISPATCHED,
        recommendation_score=92.5
    )
    db_session.add(assignment)
    db_session.commit()
    assert assignment.id is not None

    # 9. Notification
    notif = Notification(
        user_id=user.id,
        title="New Critical Incident",
        message="Incident NEXUS-TEST-0001 requires verification",
        notification_type=NotificationType.INCIDENT_UPDATE
    )
    db_session.add(notif)
    db_session.commit()
    assert notif.id is not None

    # 10. Audit Log
    audit = AuditLog(
        user_id=user.id,
        action="incident_created",
        entity_type="incident",
        entity_id=str(incident.id),
        old_values=None,
        new_values={"status": "reported"}
    )
    db_session.add(audit)
    db_session.commit()
    assert audit.id is not None

    # 11. Model Registry
    reg = ModelRegistry(
        model_key="test_model",
        display_name="Test Classifier",
        version="1.0.0",
        framework="pytorch",
        is_active=True
    )
    db_session.add(reg)
    db_session.commit()
    assert reg.id is not None
