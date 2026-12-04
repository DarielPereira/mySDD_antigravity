"""Minimal starter module for the Python backend."""


def greet(name: str) -> str:
    """Return a normalized greeting for the given name."""
    cleaned = name.strip()
    if not cleaned:
        raise ValueError("name must not be empty")
    return f"Hello, {cleaned}!"
