import sys
import os
from datetime import datetime, timezone, timedelta

# Ensure python path sees root
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.app.core.database import Base, engine, SessionLocal
from backend.app.core.security import get_password_hash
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

def init_db():
    print("Initializing NEXUS AI database schema...")
    Base.metadata.create_all(bind=engine)
    print("Database tables created successfully.")

def seed_db():
    db = SessionLocal()
    try:
        # Check if already seeded
        if db.query(User).first():
            print("Database already contains data. Skipping initial seed.")
            return

        print("Seeding initial data...")

        # 1. Model Registry
        models = [
            ModelRegistry(
                model_key="vision_yolo11",
                display_name="Ultralytics YOLO11 Disaster Vision",
                version="11.0.1",
                framework="ultralytics/pytorch",
                weights_path="ai_engine/weights/yolo11n.pt",
                is_active=True,
                metrics_summary={"mAP50": 0.884, "precision": 0.89, "recall": 0.87},
                fallback_strategy="rule-based CV color/contour heuristic"
            ),
            ModelRegistry(
                model_key="speech_whisper",
                display_name="faster-whisper Multilingual STT (EN, KN, HI)",
                version="1.0.3",
                framework="faster-whisper/ctranslate2",
                weights_path="ai_engine/weights/whisper-small",
                is_active=True,
                metrics_summary={"wer_kn": 0.14, "wer_hi": 0.11, "wer_en": 0.07},
                fallback_strategy="wav-energy speech presence indicator"
            ),
            ModelRegistry(
                model_key="nlp_ner",
                display_name="Multilingual IndicBERT Emergency Extractor",
                version="2.1.0",
                framework="transformers/pytorch",
                weights_path="ai_engine/weights/indicbert-ner",
                is_active=True,
                metrics_summary={"f1_score": 0.92},
                fallback_strategy="regex and keyword lexical matcher"
            ),
            ModelRegistry(
                model_key="severity_xgb",
                display_name="XGBoost Emergency Priority Classifier (P0-P3)",
                version="1.4.2",
                framework="xgboost",
                weights_path="ai_engine/weights/xgb_severity.json",
                is_active=True,
                metrics_summary={"accuracy": 0.941, "macro_f1": 0.935},
                fallback_strategy="weighted rule-based priority calculator"
            ),
            ModelRegistry(
                model_key="duplicate_st",
                display_name="Sentence Transformers Paraphrase MiniLM",
                version="2.2.2",
                framework="sentence-transformers",
                weights_path="ai_engine/weights/paraphrase-minilm",
                is_active=True,
                metrics_summary={"cosine_threshold": 0.82},
                fallback_strategy="geo-temporal proximity and token jaccard"
            ),
        ]
        db.add_all(models)

        # 2. Users (Role-based testing accounts)
        users = [
            User(
                username="admin",
                email="admin@nexus.gov.in",
                phone_number="+91-9880000001",
                hashed_password=get_password_hash("Admin@123"),
                full_name="National Operations Admin",
                role=UserRole.ADMIN
            ),
            User(
                username="operator_karnataka",
                email="operator@nexus.gov.in",
                phone_number="+91-9880000002",
                hashed_password=get_password_hash("Operator@123"),
                full_name="Karnataka SDRF Senior Dispatcher",
                role=UserRole.OPERATOR
            ),
            User(
                username="rescue_team1",
                email="rescue@nexus.gov.in",
                phone_number="+91-9880000003",
                hashed_password=get_password_hash("Rescue@123"),
                full_name="Capt. Rajesh Kumar (SDRF Alpha)",
                role=UserRole.RESCUE
            ),
            User(
                username="citizen_ashok",
                email="citizen@nexus.gov.in",
                phone_number="+91-9880000004",
                hashed_password=get_password_hash("Citizen@123"),
                full_name="Ashok Gowda",
                role=UserRole.CITIZEN
            ),
        ]
        db.add_all(users)
        db.commit()

        # 3. Locations (Karnataka demonstration coordinates)
        loc_koramangala = Location(
            latitude=12.9352,
            longitude=77.6245,
            address="80 Feet Road, 4th Block, Koramangala",
            landmark="Sony World Signal",
            city="Bengaluru",
            district="Bengaluru Urban",
            state="Karnataka",
            postal_code="560034"
        )
        loc_whitefield = Location(
            latitude=12.9698,
            longitude=77.7500,
            address="ITPL Main Rd, Whitefield",
            landmark="Near Hope Farm Junction",
            city="Bengaluru",
            district="Bengaluru Urban",
            state="Karnataka",
            postal_code="560066"
        )
        loc_hebbal = Location(
            latitude=13.0358,
            longitude=77.5970,
            address="Hebbal Flyover, Bellary Road",
            landmark="Hebbal Lake",
            city="Bengaluru",
            district="Bengaluru Urban",
            state="Karnataka",
            postal_code="560024"
        )
        loc_sdrf_hq = Location(
            latitude=12.9716,
            longitude=77.5946,
            address="Cubbon Road SDRF Emergency Base",
            landmark="Near Vidhana Soudha",
            city="Bengaluru",
            district="Bengaluru Urban",
            state="Karnataka",
            postal_code="560001"
        )
        db.add_all([loc_koramangala, loc_whitefield, loc_hebbal, loc_sdrf_hq])
        db.commit()

        # 4. Rescue Teams
        team_water = RescueTeam(
            team_code="TEAM-WATER-01",
            name="SDRF Quick Water Rescue Unit 1",
            leader_name="Inspector Ramesh Babu",
            contact_phone="+91-9881112233",
            current_location_id=loc_sdrf_hq.id,
            capabilities=["water_rescue", "boat_evacuation", "flood_first_aid", "submersible_pumps"],
            availability=TeamAvailability.AVAILABLE,
            capacity=12
        )
        team_fire = RescueTeam(
            team_code="TEAM-FIRE-04",
            name="Karnataka Fire & Emergency Quick Strike",
            leader_name="Chief Suresh Patil",
            contact_phone="+91-9882223344",
            current_location_id=loc_hebbal.id,
            capabilities=["firefighting", "smoke_clearance", "structural_shoring", "hazmat_containment"],
            availability=TeamAvailability.AVAILABLE,
            capacity=8
        )
        team_medical = RescueTeam(
            team_code="TEAM-MED-09",
            name="108 Disaster Medical Triage Mobile Unit",
            leader_name="Dr. Ananya Rao",
            contact_phone="+91-9883334455",
            current_location_id=loc_koramangala.id,
            capabilities=["trauma_first_aid", "triage", "oxygen_support", "advanced_cardiac_life_support"],
            availability=TeamAvailability.AVAILABLE,
            capacity=6
        )
        db.add_all([team_water, team_fire, team_medical])
        db.commit()

        # 5. Demonstration Incidents & Reports
        # Incident 1: Severe Flash Flood in Koramangala
        inc_flood = Incident(
            incident_number="NEXUS-2026-0001",
            title="Severe Flash Flooding on 80ft Road Koramangala",
            description="Water depth ~4.5 feet, stranded vehicles and ground floor flooding. Elderly residents trapped.",
            category="flooded_road",
            priority=IncidentPriority.P0,
            status=IncidentStatus.VERIFIED,
            location_id=loc_koramangala.id,
            verified_by_user_id=users[1].id,
            verified_at=datetime.now(timezone.utc),
            severity_score=94.5
        )
        db.add(inc_flood)
        db.commit()

        rep_flood = Report(
            report_number="REP-2026-0001",
            incident_id=inc_flood.id,
            citizen_user_id=users[3].id,
            raw_text="80 ಅಡಿ ರಸ್ತೆಯಲ್ಲಿ ಭಾರಿ ಪ್ರವಾಹ ಉಂಟಾಗಿದೆ, ಕಾರುಗಳು ಮುಳುಗಿವೆ, ನೀರು 4 ಅಡಿ ತಲುಪಿದೆ ದಯವಿಟ್ಟು ಬೋಟ್ ಕಳುಹಿಸಿ! (Heavy flooding on 80ft road, cars submerged, water reached 4ft, please send boat!)",
            source_type=ReportSource.WEB,
            language=ReportLanguage.KN,
            location_id=loc_koramangala.id,
            original_timestamp=datetime.now(timezone.utc) - timedelta(minutes=25),
            sync_status="synced"
        )
        db.add(rep_flood)
        db.commit()

        # AI Analysis for flood
        analysis_flood_nlp = AIAnalysis(
            report_id=rep_flood.id,
            incident_id=inc_flood.id,
            analysis_type=AnalysisType.NLP,
            model_name="IndicBERT Emergency Extractor",
            model_version="2.1.0",
            inference_time_ms=85.2,
            structured_output={
                "emergency_category": "flooded_road",
                "location_extracted": "80 Feet Road Koramangala",
                "people_affected": 15,
                "injury_mentions": 0,
                "infrastructure_damage": "cars submerged, road impassable",
                "severity_signals": ["heavy flooding", "cars submerged", "send boat"]
            },
            confidence_score=0.96,
            status=AnalysisStatus.COMPLETED
        )
        analysis_flood_sev = AIAnalysis(
            report_id=rep_flood.id,
            incident_id=inc_flood.id,
            analysis_type=AnalysisType.SEVERITY,
            model_name="XGBoost Emergency Priority Classifier",
            model_version="1.4.2",
            inference_time_ms=12.4,
            structured_output={
                "predicted_priority": "P0",
                "confidence": 0.945,
                "contributing_factors": [
                    {"factor": "Water depth > 4ft", "weight": 0.40},
                    {"factor": "Submerged vehicles / impassable route", "weight": 0.35},
                    {"factor": "Trapped citizens requesting boat", "weight": 0.25}
                ]
            },
            confidence_score=0.945,
            status=AnalysisStatus.COMPLETED
        )
        db.add_all([analysis_flood_nlp, analysis_flood_sev])

        # Assignment for flood
        assign_flood = Assignment(
            incident_id=inc_flood.id,
            rescue_team_id=team_water.id,
            assigned_by_user_id=users[1].id,
            status=AssignmentStatus.DISPATCHED,
            recommendation_score=96.0,
            travel_distance_km=4.8,
            estimated_travel_minutes=14.0,
            dispatch_notes="Deploy motorized inflatable boats and life vests immediately. Target stranded vehicles at Sony World junction.",
            dispatched_at=datetime.now(timezone.utc) - timedelta(minutes=10)
        )
        db.add(assign_flood)
        team_water.availability = TeamAvailability.ASSIGNED

        # Incident 2: Structural Fire in Whitefield
        inc_fire = Incident(
            incident_number="NEXUS-2026-0002",
            title="Commercial Complex Transformer Fire and Dense Smoke",
            description="Electrical transformer caught fire near tech park, thick black smoke spreading to nearby building.",
            category="fire",
            priority=IncidentPriority.P1,
            status=IncidentStatus.VERIFIED,
            location_id=loc_whitefield.id,
            verified_by_user_id=users[1].id,
            verified_at=datetime.now(timezone.utc) - timedelta(minutes=45),
            severity_score=82.0
        )
        db.add(inc_fire)
        db.commit()

        # Audit log for demonstration
        audit1 = AuditLog(
            user_id=users[1].id,
            action="incident_status_change",
            entity_type="incident",
            entity_id=str(inc_flood.id),
            old_values={"status": "reported", "priority": "P2"},
            new_values={"status": "verified", "priority": "P0"},
            ip_address="127.0.0.1"
        )
        db.add(audit1)
        db.commit()

        print("NEXUS AI Database seeding completed successfully!")
    finally:
        db.close()

if __name__ == "__main__":
    init_db()
    seed_db()
