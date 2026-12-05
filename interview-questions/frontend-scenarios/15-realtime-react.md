# How would you architect real-time UI updates in React using WebSockets or Server-Sent Events?

## Key notes

- **Situation:** A React screen needs live server data.
- **Task:** Keep updates correct and responsive through disconnects.
- **Actions:**
  - Use Server-Sent Events for one-way updates; use WebSockets when the client must send frequent messages too.
  - Fetch a snapshot with a cursor, then subscribe from it. Apply versioned events in order, ignore duplicates, and refetch after an unrecoverable gap.
  - Reconnect with backoff and resume from the last applied event. Show stale status when freshness matters.
  - Update a shared cache, batch event bursts, and subscribe components to only their needed data. Clean up connections and listeners.
  - Authenticate over HTTPS or WSS, authorize subscriptions, validate payloads, and fall back to polling.
  - Test disconnects, event ordering, bursts, credential expiry, and cleanup; monitor update delay and connection health.
- **Result:** Aim for timely updates without missed changes, excessive renders, or lingering connections.

## Talk track

I would first check the direction of traffic. For a dashboard or notifications, I would start with Server-Sent Events. For chat or collaboration, where the client sends frequent messages too, I would use WebSockets.

I would load a snapshot and its cursor, then subscribe from that cursor so setup does not lose events. Event IDs or versions would let me ignore duplicates and detect gaps. I would refetch if a gap could not be recovered. After a disconnect, I would reconnect with backoff and resume from the last applied event. I would show when data is stale if freshness affects a user's decision.

In React, I would keep the connection in a shared data layer, batch bursts, and let components subscribe to only the data they display. I would clean up unused connections. I would secure and validate the stream, provide a polling fallback, test network drops and event ordering, and monitor update delay.
