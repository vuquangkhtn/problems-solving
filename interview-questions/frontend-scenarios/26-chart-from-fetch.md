# Fetch, bucket and chart data without a chart library

## Key notes

- **Situation:** A text endpoint returns two hundred birth years, one per line. They must become a histogram of counts by decade.
- **Task:** Turn raw text into a correct tally and readable bars, while handling a request that fails or returns late.
- **Actions:**
  - Split the work into three steps: fetch, process, display.
  - Split the response on newlines, drop the blank lines, and coerce each value to a number.
  - Bucket each year with `Math.floor(year / 10) * 10`, and tally into an object keyed by decade.
  - Round the maximum count up to a neat number, and size each bar as a share of it.
  - Label both axes, and keep the labels aligned with the bars.
  - Go beyond the source: ignore stale responses or abort them, and add loading and error states.
- **Result:** A refresh in quick succession never shows data from an older request, and a failed request shows an error instead of an empty chart.

## Talk track

I would separate fetching, processing and rendering, because each can be tested on its own. Processing a text response is less familiar than parsing JSON: split on newlines, remove the blanks, and convert to numbers before doing any math.

The bucketing is one line: floor the year divided by ten, then multiply by ten. The chart is a few divs whose heights are percentages of a maximum rounded up, so the tallest bar never touches the top.

The sample solution skips the part its own prompt asks for. I would guard against race conditions by ignoring a response that is no longer the latest, or by aborting the previous request. And I would show a loading state and an error state.
