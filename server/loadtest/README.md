# Load test

Simulates concurrent players of the solo Country Flags mode. Each player connects over Socket.IO, starts a game and
sends a guess every 0.8 to 1.5 seconds (about 80% correct). Latency is the time from sending a guess to receiving the
server's verdict.

```bash
cd server
npm install
npm run loadtest                       # 500, 1000, 2000 and 3000 players
LEVELS=3000 HOLD=60 npm run loadtest   # one level, measured for 60 seconds
```

The script starts its own server with a throwaway secret and an unreachable database, so it never touches real data.

## Results

2026-12-11, Intel Core Ultra 7 255H (16 threads), Node 26.13.0, Windows 11, 30 seconds per level.

| Players | Dropped | Guesses/s | p50    | p95    | p99    | Server memory |
|---------|---------|-----------|--------|--------|--------|---------------|
| 500     | 0       | 431       | 0.8 ms | 2.6 ms | 3.8 ms | 103 MB        |
| 3,000   | 0       | 2,592     | 2.0 ms | 6.2 ms | 8.4 ms | 294 MB        |

## What this does not show

- The players and the server run on the same machine, so network latency is not included.
- Only the solo mode is exercised. Duels and database writes are not covered.
- This measures the server code on a laptop, not the capacity of the much smaller production machine.
