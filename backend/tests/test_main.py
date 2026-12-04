import pytest

from app.main import greet


def test_greet_returns_greeting() -> None:
    assert greet("Antigravity") == "Hello, Antigravity!"


def test_greet_trims_whitespace() -> None:
    assert greet("  SDD  ") == "Hello, SDD!"


def test_greet_rejects_empty_name() -> None:
    with pytest.raises(ValueError, match="must not be empty"):
        greet("   ")
