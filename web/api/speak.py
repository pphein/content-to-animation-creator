"""Auto voice for the pilot, as a Vercel function: POST /api/speak.

Takes {"voice", "rate", "pitch", "texts"} and answers a JSON list of base64 MP3s,
like server.mjs. It uses edge-tts, an unofficial way to Microsoft's online voices:
for a small test only. Visitors need the code in the PILOT_CODE setting, and
without that setting nobody can use it.
"""
import asyncio
import base64
import hmac
import json
import os
import re
from http.cookies import CookieError, SimpleCookie
from http.server import BaseHTTPRequestHandler

import edge_tts

PARALLEL = 4
ATTEMPTS = 3
MAX_BODY = 60_000
MAX_TEXTS = 40
MAX_LETTERS = 3000  # in one request: a scene has a few hundred
RULES = {"voice": r"[a-z]{2}-[A-Z]{2}-[A-Za-z]+", "rate": r"[+-]\d{1,2}%", "pitch": r"[+-]\d{1,2}Hz"}


class Refused(Exception):
    def __init__(self, status, message):
        super().__init__(message)
        self.status = status


def allowed(cookies):
    """Whether the visitor has the pilot code. It comes in a cookie."""
    code = os.environ.get("PILOT_CODE", "").strip()
    if len(code) < 6:
        raise Refused(503, "Auto voice is turned off here. (PILOT_CODE is not set, or is shorter than 6 characters.)")
    try:
        given = SimpleCookie(cookies or "").get("pilot")
    except CookieError:
        given = None
    return bool(given) and hmac.compare_digest(given.value.encode(), code.encode())


def jobs_from(raw):
    """Checks a request, and returns a list of {"text", "voice", "rate", "pitch"}."""
    try:
        data = json.loads(raw)
        same = {key: data.get(key, "+0Hz" if key == "pitch" else None) for key in RULES}
        jobs = [{**same, "text": t} if isinstance(t, str) else {"pitch": "+0Hz", **t} for t in data["texts"]]
        good = 0 < len(jobs) <= MAX_TEXTS and all(
            isinstance(job["text"], str) and job["text"].strip() and all(re.fullmatch(rule, job[key]) for key, rule in RULES.items()) for job in jobs)
    except (ValueError, KeyError, TypeError, AttributeError):
        good = False
    if not good:
        raise Refused(400, "Invalid voice request")
    if sum(len(job["text"]) for job in jobs) > MAX_LETTERS:
        raise Refused(413, "This scene is too long for the auto voice. Split it into two scenes.")
    return jobs


async def speak(job, gate):
    async with gate:
        for attempt in range(ATTEMPTS):
            try:
                return await asyncio.wait_for(fetch(job), 8 + len(job["text"]) / 15)
            except Exception as e:
                if attempt == ATTEMPTS - 1:
                    if isinstance(e, edge_tts.exceptions.NoAudioReceived):
                        raise Refused(422, f"This voice could not read “{job['text'][:80]}”. Try another voice.") from e
                    print("voice service:", type(e).__name__, e)  # for the Vercel log
                    raise Refused(502, "The online voice service did not answer. Try again in a minute.") from e
                await asyncio.sleep(0.5 * (attempt + 1))


async def fetch(job):
    talk = edge_tts.Communicate(job["text"], job["voice"], rate=job["rate"], pitch=job["pitch"], connect_timeout=6, receive_timeout=10)
    return base64.b64encode(b"".join([part["data"] async for part in talk.stream() if part["type"] == "audio"])).decode()


async def speak_all(jobs):
    gate = asyncio.Semaphore(PARALLEL)
    return await asyncio.gather(*[speak(job, gate) for job in jobs])


class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        try:
            if not allowed(self.headers.get("cookie")):
                raise Refused(401, "Enter the pilot code first. It was sent to you with the link.")
            size = int(self.headers.get("content-length") or 0)
            if not 0 < size <= MAX_BODY:
                raise Refused(413, "Too large")
            self.answer(200, "application/json", json.dumps(asyncio.run(speak_all(jobs_from(self.rfile.read(size))))))
        except Refused as e:
            self.answer(e.status, "text/plain; charset=utf-8", str(e))

    def answer(self, status, kind, text):
        body = text.encode()
        self.send_response(status)
        self.send_header("content-type", kind)
        self.send_header("content-length", str(len(body)))
        self.send_header("cache-control", "no-store")
        self.end_headers()
        self.wfile.write(body)
