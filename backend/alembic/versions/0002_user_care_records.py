"""add kyc triage and care session tables

Revision ID: 0002_user_care_records
Revises: 0001_initial_core_auth
Create Date: 2026-07-10 00:00:01.000000
"""

from __future__ import annotations

import sqlalchemy as sa
from alembic import op


revision = "0002_user_care_records"
down_revision = "0001_initial_core_auth"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "kyc_profiles",
        sa.Column("id", sa.String(length=36), primary_key=True, nullable=False),
        sa.Column("user_id", sa.String(length=36), nullable=False),
        sa.Column("tier", sa.Integer(), nullable=False, server_default=sa.text("0")),
        sa.Column("status", sa.String(length=32), nullable=False, server_default=sa.text("'not_started'")),
        sa.Column("nin", sa.String(length=32), nullable=True),
        sa.Column("bvn", sa.String(length=32), nullable=True),
        sa.Column("date_of_birth", sa.Date(), nullable=True),
        sa.Column("address", sa.Text(), nullable=True),
        sa.Column("document_type", sa.String(length=255), nullable=True),
        sa.Column("document_name", sa.String(length=255), nullable=True),
        sa.Column("submitted_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("verified_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("rejected_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("rejection_reason", sa.Text(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.text("CURRENT_TIMESTAMP")),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.text("CURRENT_TIMESTAMP")),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE"),
        sa.UniqueConstraint("user_id"),
    )
    op.create_index(op.f("ix_kyc_profiles_user_id"), "kyc_profiles", ["user_id"], unique=False)

    op.create_table(
        "triage_sessions",
        sa.Column("id", sa.String(length=36), primary_key=True, nullable=False),
        sa.Column("user_id", sa.String(length=36), nullable=False),
        sa.Column("status", sa.String(length=32), nullable=False, server_default=sa.text("'draft'")),
        sa.Column("concern", sa.Text(), nullable=True),
        sa.Column("urgency", sa.String(length=32), nullable=False, server_default=sa.text("'unknown'")),
        sa.Column("result_title", sa.String(length=255), nullable=True),
        sa.Column("result_summary", sa.Text(), nullable=True),
        sa.Column("recommended_action", sa.Text(), nullable=True),
        sa.Column("consent_given", sa.Boolean(), nullable=False, server_default=sa.text("0")),
        sa.Column("started_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("completed_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("facility_name", sa.String(length=255), nullable=True),
        sa.Column("location", sa.String(length=255), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.text("CURRENT_TIMESTAMP")),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.text("CURRENT_TIMESTAMP")),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE"),
    )
    op.create_index(op.f("ix_triage_sessions_user_id"), "triage_sessions", ["user_id"], unique=False)

    op.create_table(
        "triage_messages",
        sa.Column("id", sa.String(length=36), primary_key=True, nullable=False),
        sa.Column("triage_session_id", sa.String(length=36), nullable=False),
        sa.Column("sender", sa.String(length=16), nullable=False),
        sa.Column("message", sa.Text(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.text("CURRENT_TIMESTAMP")),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.text("CURRENT_TIMESTAMP")),
        sa.ForeignKeyConstraint(["triage_session_id"], ["triage_sessions.id"], ondelete="CASCADE"),
    )
    op.create_index(op.f("ix_triage_messages_triage_session_id"), "triage_messages", ["triage_session_id"], unique=False)

    op.create_table(
        "care_sessions",
        sa.Column("id", sa.String(length=36), primary_key=True, nullable=False),
        sa.Column("user_id", sa.String(length=36), nullable=False),
        sa.Column("provider_name", sa.String(length=255), nullable=False),
        sa.Column("provider_specialty", sa.String(length=255), nullable=True),
        sa.Column("facility_name", sa.String(length=255), nullable=False),
        sa.Column("status", sa.String(length=32), nullable=False, server_default=sa.text("'scheduled'")),
        sa.Column("budget_cents", sa.Integer(), nullable=False, server_default=sa.text("0")),
        sa.Column("amount_used_cents", sa.Integer(), nullable=False, server_default=sa.text("0")),
        sa.Column("token_code", sa.String(length=32), nullable=True),
        sa.Column("token_expires_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("started_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("ended_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("scheduled_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("notes", sa.Text(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.text("CURRENT_TIMESTAMP")),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.text("CURRENT_TIMESTAMP")),
        sa.ForeignKeyConstraint(["user_id"], ["users.id"], ondelete="CASCADE"),
    )
    op.create_index(op.f("ix_care_sessions_user_id"), "care_sessions", ["user_id"], unique=False)
    op.create_index(op.f("ix_care_sessions_token_code"), "care_sessions", ["token_code"], unique=True)


def downgrade() -> None:
    op.drop_index(op.f("ix_care_sessions_token_code"), table_name="care_sessions")
    op.drop_index(op.f("ix_care_sessions_user_id"), table_name="care_sessions")
    op.drop_table("care_sessions")
    op.drop_index(op.f("ix_triage_messages_triage_session_id"), table_name="triage_messages")
    op.drop_table("triage_messages")
    op.drop_index(op.f("ix_triage_sessions_user_id"), table_name="triage_sessions")
    op.drop_table("triage_sessions")
    op.drop_index(op.f("ix_kyc_profiles_user_id"), table_name="kyc_profiles")
    op.drop_table("kyc_profiles")
