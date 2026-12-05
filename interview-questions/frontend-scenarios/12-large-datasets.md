# You need to process and display huge datasets without freezing the browser. What techniques would you use?

## Key notes

- **Situation:** Large datasets can stall download, processing, or rendering.
- **Task:** Keep interactions responsive while users inspect the data they need.
- **Actions:**
  - Profile a realistic dataset to separate transfer, CPU, DOM, and memory costs.
  - Request needed fields in bounded pages; filter or aggregate on the server when appropriate.
  - Use a Web Worker for expensive processing; chunk main-thread work, yield between chunks, and cancel stale jobs.
  - Virtualize rows; consider canvas for dense charts with an accessible data view.
  - Bound caches and queues; apply backpressure to incoming streams.
  - Compare interaction latency, scrolling, load time, and memory with the baseline; check accessibility.
- **Result:** Aim for responsive interactions and bounded memory, confirmed by measurement.

## Talk track

I would first profile a realistic case on a representative device. I would check whether the delay comes from the network, parsing, calculations, rendering, or memory pressure.

If users only need a slice, I would request bounded pages and relevant fields, with filtering or aggregation on the server. For necessary client-side processing, I would use a Web Worker. If work must stay on the main thread, I would split it into small chunks and yield so input can be handled. I would cancel stale searches and calculations.

For display, I would virtualize rows. A dense chart might use canvas, with an accessible data view. I would cap caches and queued updates, especially for live data. Finally, I would compare interaction latency, scrolling, load time, and memory with the baseline, and test keyboard and screen-reader access.
