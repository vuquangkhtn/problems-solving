# State Management

### What is Flux?

<!-- id: JTC4IS2r3U, noteType: Basic-66869 -->

- Flux is an architecture based on unidirectional data flow.
- User actions are dispatched, stores update their state, and views consume the new state.
- It influenced Redux and other state-management approaches.

### What is Redux?

<!-- id: D%yTdeOz31, noteType: Basic-66869 -->

- Redux is a predictable state container that can be used with React or other UI libraries.
- Modern Redux applications should generally use Redux Toolkit.
- React-Redux commonly exposes state with `useSelector` and dispatch with `useDispatch`.

### What are the core principles of Redux?

<!-- id: L?3|K^p;nZ, noteType: Basic-66869 -->

- **Single source of truth:** Application state is held in a store.
- **State is read-only:** Components dispatch actions instead of mutating state directly.
- **Pure updates:** Reducers calculate the next state from the previous state and an action.

### What is the difference between `mapStateToProps()` and `mapDispatchToProps()`?

<!-- id: nT}{UKCH@y, noteType: Basic-66869 -->

- `mapStateToProps()` selects values from the Redux store and passes them as props.
- `mapDispatchToProps()` provides dispatching functions or action creators as props.
- These APIs belong to the older `connect()` pattern; modern React-Redux code commonly uses typed hooks.

### Can I dispatch an action in a reducer?

<!-- id: cW0lc`wjNe, noteType: Basic-66869 -->

- No. A reducer should calculate and return the next state without side effects.
- Dispatching from a reducer can create recursive updates and unpredictable state transitions.
- Dispatch follow-up actions from middleware, a thunk, a listener, or the component that initiated the operation.

### What is the difference between React Context and React Redux?

<!-- id: O|C$F95Ya-, noteType: Basic-66869 -->

- Context is built into React and is useful for values such as themes, locale, and authentication.
- Redux provides a centralized state model, reducers, middleware, selectors, DevTools, and predictable update conventions.
- Context is not automatically a replacement for Redux; the right choice depends on update frequency, state complexity, and debugging needs.

### How do you make an asynchronous request in Redux?

<!-- id: cO*hTP`t{X, noteType: Basic-66869 -->

- Use a thunk, RTK Query, listener middleware, or another middleware-based approach.
- Keep request lifecycle state explicit: idle, loading, succeeded, and failed.
- Prefer RTK Query for server-cache concerns such as fetching, caching, invalidation, and deduplication.

### What is the difference between a component and a container in React Redux?

<!-- id: h[:7?W`BQ;, noteType: Basic-66869 -->

- A presentational component focuses on rendering UI from props.
- A container connects to the store, selects state, dispatches actions, and passes data to presentational components.
- This distinction is an older architectural convention; hooks now let any function component select state and dispatch actions directly.

### What is Redux Saga and what are its benefits?

<!-- id: yhp:KT%)!|, noteType: Basic-66869 -->

- Redux Saga manages complex side effects with generator functions.
- Benefits include cancellation, concurrency, sequencing, racing, and testable effect descriptions.
- It is powerful but adds conceptual and runtime complexity; use it when the workflow justifies that complexity.

### What are the differences between `call()` and `put()` in Redux Saga?

<!-- id: ltnzbOZ4mz, noteType: Basic-66869 -->

- `call(fn, args)` describes calling a function or Promise-returning operation.
- `put(action)` describes dispatching an action to the Redux store.
- Both return effect descriptions for the Saga middleware to execute.

### What is Redux Thunk?

<!-- id: E))z6dtXj3, noteType: Basic-66869 -->

- Redux Thunk allows an action creator to return a function instead of a plain action object.
- The thunk receives `dispatch` and `getState` and can perform asynchronous work before dispatching ordinary actions.
- Redux Toolkit includes thunk middleware by default in its standard store setup.

### What are the differences between Redux Saga and Redux Thunk?

<!-- id: h3pZ0Tf[Zs, noteType: Basic-66869 -->

- Thunk uses ordinary functions and Promises and is usually simpler to adopt.
- Saga uses generators and declarative effects and is useful for complex cancellation or concurrency workflows.
- Neither is automatically better; choose based on workflow complexity and team familiarity.

### What are Redux selectors and why use them?

<!-- id: D&@%=.daPO, noteType: Basic-66869 -->

- A selector reads state and returns the value a component or feature needs.
- Selectors hide the store shape and keep components from depending on internal state structure.
- Memoized selectors avoid recomputing derived data when their inputs have not changed.

### What is an action in Redux?

<!-- id: lQR+]!`<bS, noteType: Basic-66869 -->

- An action is a plain object describing an event or requested state change.
- It must have a `type` property and may include a payload.
- Actions describe what happened; reducers decide how state changes.

### What is Reselect and how does it work?

<!-- id: K>1*eOxf5&, noteType: Basic-66869 -->

- Reselect is a library for creating memoized Redux selectors.
- An output selector recomputes only when its input-selector results change.
- It is useful for filtering, sorting, aggregating, or deriving view data without storing duplicate state.

### Do I need to keep all state in Redux?

<!-- id: s<_LqmJ_tz, noteType: Basic-66869 -->

- No. Keep temporary UI state local when only one component or feature needs it.
- Consider shared state when multiple areas need the same data, the state must survive navigation, or updates require centralized workflows and debugging.
- Server data often belongs in a server-cache tool such as RTK Query rather than handwritten global state.

### What are Recoil's core state-management concepts?

<!-- id: Gyhl*=HSc`, noteType: Basic-66869 -->

- Recoil models state as a graph of **atoms**, **selectors**, and components.
- Atoms are writable units of shared state.
- Selectors derive computed or asynchronous values from atoms or other selectors.
- `RecoilRoot` provides the state context; `useRecoilState()` reads and writes an atom; `useRecoilValue()` reads an atom or selector.
- Treat Recoil as a library-specific option and verify its maintenance status before choosing it for a new application.

### What is React Query and what problem does it solve?

<!-- id: Il[{noo{4a, noteType: Basic-66869 -->

- React Query (now TanStack Query) is a **server-state** library: it fetches, caches, deduplicates, and background-refreshes data for you.
- Server state is not like client state: the server owns it, it can go stale, and it must be re-synced — so copying it into a store by hand creates work.
- `useQuery` reads data, `useMutation` writes data, and query keys identify cache entries.
- **One-line answer:** "Server state is a cache you keep fresh, not a value you copy into your store."

### What is a query key in React Query?

<!-- id: IlL&FhVU]O, noteType: Basic-66869 -->

- A query key is a serializable array that identifies one cache entry, such as `['todos', { page: 2 }]`.
- It works like a dependency array: include every input the fetch depends on (id, filters, pagination).
- The same key always means the same cache entry, which enables deduplication, invalidation, and prefetching.
- Keys are hashed deterministically, so object key order does not matter — but array order does.

### What is the difference between `staleTime` and `gcTime` in React Query?

<!-- id: As&*;iste=, noteType: Basic-66869 -->

- `staleTime` is how long data counts as **fresh**: fresh data will not refetch on mount, focus, or reconnect.
- `gcTime` (formerly `cacheTime`) is how long **inactive** data stays in the cache before garbage collection.
- Stale means "allowed to refetch"; garbage means "evicted from memory".
- Defaults are `staleTime: 0` and `gcTime: 5 minutes`, so out of the box data refetches on every mount.

### When does React Query refetch data?

<!-- id: vq~|br&Wel, noteType: Basic-66869 -->

- Refetch triggers: on mount when data is stale, on window focus, on network reconnect, and on an interval if configured.
- Each trigger is tunable per query or globally via `staleTime` and the `refetchOn*` options.
- Several components mounting with the same key dedupe into a single request.
- The point is a cache that heals itself: users see cached data instantly while fresh data arrives in the background.

### What are mutations in React Query and how do you update the cache?

<!-- id: O|EB?r^>=d, noteType: Basic-66869 -->

- `useMutation` wraps a write such as POST, PUT, or DELETE; calling `mutate()` runs it.
- After success, invalidate the affected keys: `queryClient.invalidateQueries(['todos'])` marks them stale, and active ones refetch.
- For surgical updates, write straight to the cache with `queryClient.setQueryData`.
- Prefer invalidation over hand-written loading/error flags in a store: the cache lifecycle is already managed.

### What is an optimistic update in React Query?

<!-- id: .9y3NBnz]4, noteType: Basic-66869 -->

- Update the cache immediately with the expected result, before the server confirms.
- In `onMutate`: cancel outgoing refetches for the key, snapshot the current cache, and write the expected value.
- In `onError`: roll back to the snapshot. In `onSettled`: invalidate so the client resyncs with the server.
- The UI feels instant, and correctness is preserved because a rollback and resync always follow a failure.

### What is Zustand?

<!-- id: Hf@F1]aQ!E, noteType: Basic-66869 -->

- Zustand is a minimal state-management library: one `create()` call returns a hook you can use anywhere.
- No Provider wrapper, no action types, no reducers — state lives in a store outside React.
- Components subscribe with selectors, so only the components whose slice changed re-render.
- It follows simplified Flux ideas: update with `set`, read with `get`, and the store also works outside React components.

### How do you create and use a Zustand store?

<!-- id: 0}[%mvQGRZ, noteType: Basic-66869 -->

- Create: `const useStore = create(set => ({ count: 0, inc: () => set(s => ({ count: s.count + 1 })) }))`.
- Consume: `const count = useStore(s => s.count)` and `const inc = useStore(s => s.inc)`.
- `set` shallow-merges by default, so partial updates do not need spreading the whole state.
- Scale by composing slice creators into one store, or keep several small stores — both are common.

### How do you prevent unnecessary re-renders with Zustand?

<!-- id: 3<_pGZm^K!, noteType: Basic-66869 -->

- Subscribe to the smallest slice: `useStore(s => s.count)`, never the whole store.
- The default comparison is `Object.is`; a selector returning a freshly created object re-renders every time.
- For object slices, wrap the selector in `useShallow` so structurally equal values do not re-render.
- Selecting only an action is free: function references are stable across renders.

### How does Zustand compare to React Context?

<!-- id: `sSu3mCIcc, noteType: Basic-66869 -->

- Context broadcasts: every consumer re-renders when the context value changes, unless the tree is split.
- Zustand subscriptions are per-selector: only components reading the changed slice re-render.
- Context requires a Provider in the tree; a Zustand store is a plain hook with no provider.
- Use Context for low-frequency values like theme, locale, or auth; use Zustand when state changes often and consumers are scattered.

### What are the differences between Redux, React Query, and Zustand?

<!-- id: CGMTs(8>y7, noteType: Basic-66869 -->

- They are not three rivals for one job: Redux and Zustand manage **client** state, React Query manages **server** state.
- Redux offers a strict, centralized workflow; Zustand trades conventions for lightness; React Query owns fetching and caching.

| Aspect | Redux (Toolkit) | React Query | Zustand |
| --- | --- | --- | --- |
| Manages | Shared client state | Server state (a cache) | Shared client state |
| Core API | Store, slices, reducers, actions | `useQuery` / `useMutation` | Hook store, `set` / `get` |
| Boilerplate | Most | Least for fetching | Very little |
| Async server data | Thunks or RTK Query | Built in: caching, retry, dedupe, refetch | Bring your own fetch |
| Re-render control | `useSelector` selectors | Per-key observers | Per-selector subscriptions |
| DevTools | Redux DevTools, time travel | Cache inspector | Redux DevTools compatible |
| Best fit | Large apps, strict conventions, middleware | Any app that reads server data | Small-to-medium client state |

- **One-line answer:** "Separate server state from client state first, then pick the lightest client tool that fits the team."

### When would you use Redux, React Query, and Zustand together?

<!-- id: @2ME;.3+1n, noteType: Basic-66869 -->

- A common modern stack: React Query for all server data, plus Zustand or Redux for the remaining client/UI state.
- Keeping server data out of the client store removes manual loading/error flags and stale copies of server rows.
- Pick Redux when you need middleware, a strict action trail, or conventions for many teams; pick Zustand for minimal ceremony.
- The mistake to avoid is using one tool for both kinds of state — that is how stores fill with cache that goes stale.
