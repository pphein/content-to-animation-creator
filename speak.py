# /// script
# requires-python = ">=3.10"
# dependencies = ["edge-tts==7.4.3"]
# ///
"""Reads a list of {"text", "voice", "rate", "pitch"} on stdin, prints a JSON list of base64 MP3s.

Sends the texts to Microsoft's online speech service.
"""
import asyncio
import base64
import json
import sys

import edge_tts

PARALLEL = 4  # the service stalls when it gets many connections at once
ATTEMPTS = 4


async def speak(job, gate):
    text = job["text"]
    async with gate:
        for attempt in range(ATTEMPTS):
            try:
                return await asyncio.wait_for(fetch(job), 8 + len(text) / 15)
            except Exception as e:
                if attempt == ATTEMPTS - 1:
                    if isinstance(e, edge_tts.exceptions.NoAudioReceived):
                        raise RuntimeError(f"UNREADABLE {text}") from e
                    raise RuntimeError(f"{type(e).__name__} {e}".strip()) from e
                await asyncio.sleep(0.5 * (attempt + 1))


async def fetch(job):
    talk = edge_tts.Communicate(job["text"], job["voice"], rate=job["rate"], pitch=job["pitch"], connect_timeout=6, receive_timeout=10)
    audio = b"".join([part["data"] async for part in talk.stream() if part["type"] == "audio"])
    return base64.b64encode(audio).decode()


async def main():
    jobs = json.load(sys.stdin)
    gate = asyncio.Semaphore(PARALLEL)
    print(json.dumps(await asyncio.gather(*[speak(job, gate) for job in jobs])))


try:
    asyncio.run(main())
except Exception as e:
    sys.exit(str(e))
