# Live tracking map: frontend system design Q&A

## How would you design the map?

Build a map that shows three kinds of pins: officer, police, and criminal. Use a distinct icon for each kind. Each pin also shows when the location was observed and whether it is live, stale, lost, or estimated.

The frontend has a map renderer, an entity store, a sync manager, and local storage. The backend validates location observations, provides snapshots and live updates, selects nearby responders, and calculates location estimates. The frontend fetches an initial snapshot, then applies live events after the snapshot's cursor. It rejects duplicate events and older versions.

```mermaid
flowchart LR
    S["Location sources"] --> B["Backend location service"]
    B --> H["Location history"]
    B --> R["Snapshot and live event API"]
    B --> A["Nearby responder alerts"]
    B --> P["Location estimates"]

    subgraph F["Officer and police app"]
        Y["Sync manager"] --> E["Entity store"]
        E --> M["Map: pins, trails, estimates"]
        E --> U["Alerts and details"]
        E <--> C["Local cache"]
    end

    R <--> Y
    A --> U
    P --> R
```

Subscribe to pins in the visible area and to any criminal the user is actively following. Cluster dense pins. Keep the selected criminal visible when the map zooms out.

## What happens when the battery or network connection is low?

For low battery, reduce map animations and nonessential refreshes. Adjust location sampling to movement and urgency. For a weak connection, send compact updates and prioritize the followed criminal and urgent alerts.

If the app goes offline, show cached map data and the last known positions. Display their observation times and an offline indicator. Store outgoing actions until the connection returns. On reconnect, fetch current state and retry pending actions. Cached data cannot provide a new live location when the tracking source has stopped reporting.

## How do nearby officers and police receive alerts?

The backend selects responders because it has the complete, current view of their locations and availability. It filters by role, duty status, jurisdiction, and location freshness. It then ranks candidates by estimated travel time. A nearby responder receives a live alert or push notification with an alert ID, an expiry, and the observation time.

Track whether the responder has acknowledged the alert. If nobody acknowledges it before the deadline, notify dispatch and try more responders. Deduplicate push and live delivery by alert ID. Keep sensitive details behind authentication.

```mermaid
flowchart LR
    L["New criminal observation"] --> F["Find available nearby responders"]
    F --> T["Rank by travel time"]
    T --> N["Send alert with one alert ID"]
    N --> K{"Acknowledged in time?"}
    K -->|Yes| D["Show assigned responder"]
    K -->|No| X["Escalate to dispatch and more responders"]
```

## How can we estimate a criminal's location after losing the pin?

Keep the last observed position and time. Use recent observations to estimate direction and speed, then calculate an area the person could have reached. Roads, paths, travel mode, and barriers can narrow that area. Expand it as time passes.

Show a shaded possible area or dashed route, labeled as an estimate. Do not present it as a live pin. Replace the estimate when a new verified observation arrives. Eventually stop showing the estimate if it becomes too broad to help.

## What if reconnecting delivers too many locations and notifications?

For locations, fetch a fresh snapshot with the latest position of each relevant entity when the missed event backlog is large. Do not replay every missed movement on the map. Resume live events after the snapshot's cursor, so updates that arrive during resync are not lost. Batch map updates and keep only the newest pending location per entity. If the client falls behind again, fetch another snapshot.

For notifications, fetch alerts that still require action. Deduplicate alerts, group repeated updates for the same incident, and show older resolved or expired alerts in paginated history. Prioritize urgent alerts and avoid one toast or sound per missed message. The server sends bounded batches and waits for the client's processing acknowledgement before sending more.

```mermaid
flowchart TD
    O["App reconnects with last cursor"] --> Q{"Is the missed backlog small?"}
    Q -->|Yes| D["Receive bounded event batches"]
    Q -->|No| S["Fetch latest pin snapshot and its cursor"]
    D --> V["Apply events in order"]
    S --> V
    V --> L["Keep newest pending location per pin"]
    L --> M["Update map in batches"]
    O --> A["Fetch active alerts"]
    A --> G["Deduplicate and group alerts"]
    G --> I["Show urgent actions; page older history"]
    M --> R["Resume live updates after cursor"]
    I --> R
```

## Do we get only the latest update and skip old updates while offline?

Usually, yes for pin positions. If a criminal moved from A to B to C to D while the app was offline, show D after reconnecting. Keep the route history on the server. If D was observed 20 minutes ago, mark it as stale rather than live.

Do not discard still-active alerts or the user's pending actions. Those represent work that may still need attention, even if their related location updates are old.

## What does "load movement history on demand" mean?

Show the latest pin immediately after reconnecting. Download the full route only when the user opens the movement history view. This avoids loading and drawing thousands of past points during the main map's recovery.

## What does "retry queued actions safely and reconcile with the server" mean?

Suppose an officer taps "Acknowledge alert" while offline. The app saves the action with a unique action ID and shows it as pending. When the connection returns, the app sends the action. If the request fails or times out, it retries with the same ID, so the server processes the action only once.

The app then uses the server's response as the final status. If another officer already handled the alert, the app shows that state instead of claiming that the offline acknowledgement succeeded.
