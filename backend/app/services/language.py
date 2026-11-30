from app.schemas.common import Language

# Unicode blocks for the two local scripts.
_SINHALA = range(0x0D80, 0x0E00)
_TAMIL = range(0x0B80, 0x0C00)


def detect_script_language(text: str) -> Language:
    """Cheap script-based detection. Romanised Singlish/Tanglish is handled on Day 7."""
    sinhala = tamil = 0
    for ch in text:
        code = ord(ch)
        if code in _SINHALA:
            sinhala += 1
        elif code in _TAMIL:
            tamil += 1
    if sinhala == tamil == 0:
        return "en"
    return "si" if sinhala >= tamil else "ta"
